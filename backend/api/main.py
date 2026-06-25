import base64
import cv2
import numpy as np
import logging
from fastapi import FastAPI, HTTPException, Body
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import sys
import os
from dotenv import load_dotenv
from supabase import create_client, Client

load_dotenv(dotenv_path=os.path.join(os.path.dirname(__file__), '.env'))  # backend/api/.env (primary)
load_dotenv(dotenv_path=os.path.join(os.path.dirname(__file__), '../../frontend/.env'), override=False)  # frontend/.env fallback

# Append project root to path so we can import from AI
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')))

from AI.face_detection.detector import FaceDetector
from AI.embeddings.generator import EmbeddingGenerator
from AI.liveness_detection.liveness import LivenessDetector

# Setup logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("atenza.backend")

SUPABASE_URL = os.environ.get("VITE_SUPABASE_URL")
SUPABASE_KEY = os.environ.get("VITE_SUPABASE_ANON_KEY")

supabase: Client | None = None
if SUPABASE_URL and SUPABASE_KEY:
    try:
        supabase = create_client(SUPABASE_URL, SUPABASE_KEY)
        logger.info("Supabase client initialized successfully.")
    except Exception as e:
        logger.error(f"Failed to initialize Supabase client: {e}")
else:
    logger.warning("Supabase credentials not found. Running in Local Mock Mode.")

app = FastAPI(title="Atenza AI Face Recognition Backend")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict to frontend domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize AI modules
detector = FaceDetector()
emb_generator = EmbeddingGenerator()
liveness_detector = LivenessDetector()

# Pydantic schemas
class RegisterFrameRequest(BaseModel):
    student_id: str
    image: str # Base64 encoded JPEG
    frame_index: int

class DetectFrameRequest(BaseModel):
    session_id: str
    image: str # Base64 encoded JPEG

def base64_to_cv2(b64_string: str):
    """
    Decodes base64 data url into cv2 image (numpy array).
    """
    try:
        if "," in b64_string:
            b64_string = b64_string.split(",")[1]
        img_data = base64.b64decode(b64_string)
        nparr = np.frombuffer(img_data, np.uint8)
        img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
        return img
    except Exception as e:
        logger.error(f"Failed to decode base64 image: {e}")
        return None

@app.get("/")
def read_root():
    return {
        "status": "online",
        "service": "Atenza AI Engine",
        "detectors": {
            "mediapipe": detector.face_detection is not None,
            "face_recognition": emb_generator.compare_embeddings.__name__ is not None
        }
    }

@app.post("/api/register-face-frame")
async def register_face_frame(payload: RegisterFrameRequest):
    frame = base64_to_cv2(payload.image)
    if frame is None:
        raise HTTPException(status_code=400, detail="Invalid image payload")

    # 1. Detect Face
    faces = detector.detect_faces(frame)
    if not faces:
        return {
            "success": False,
            "face_detected": False,
            "message": "No face detected in frame. Adjust lighting."
        }

    # Use first detected face
    x, y, w, h = faces[0]['box']
    
    # 2. Extract Embedding
    embeddings = emb_generator.get_embeddings(frame, [(x, y, w, h)])
    if not embeddings or len(embeddings) == 0:
        return {
            "success": False,
            "face_detected": True,
            "message": "Failed to extract facial embeddings."
        }

    # Assign current_embedding from the extracted embeddings list
    current_embedding = embeddings[0]

    # Save frame embedding
    if supabase:
        try:
            # First ensure student exists in students table. If not, this update won't work.
            # Assuming student profile is already created by frontend auth flow.
            data = supabase.table("students").update({
                "face_embedding": current_embedding,
                "face_registered": True
            }).eq("student_id", payload.student_id).execute()
            
            # If no rows updated, they might not be in students table yet
            if not data.data:
                 logger.warning(f"Student {payload.student_id} not found in students table. Registering them from Python...")
                 # You might need to handle this based on your exact schema, maybe insert into students.
            else:
                 logger.info(f"Saved embedding for student {payload.student_id} to Supabase.")
        except Exception as e:
            logger.error(f"Failed to save embedding to Supabase: {e}")
    else:
        logger.info(f"Mock Mode: Frame {payload.frame_index} processed for student {payload.student_id}")

    return {
        "success": True,
        "face_detected": True,
        "message": f"Frame {payload.frame_index} processed successfully.",
        "embedding_sample": current_embedding[:5] # Return first 5 dimensions for verification
    }

@app.post("/api/detect-class-frame")
async def detect_class_frame(payload: DetectFrameRequest):
    frame = base64_to_cv2(payload.image)
    if frame is None:
        raise HTTPException(status_code=400, detail="Invalid image payload")

    # 1. Detect all faces in frame
    faces = detector.detect_faces(frame)
    if not faces:
        return {
            "success": True,
            "detected_count": 0,
            "matches": [],
            "alerts": []
        }

    matches = []
    alerts = []

    # Process each face
    for idx, face in enumerate(faces):
        box = face['box']
        
        # 2. Check Liveness
        is_live, score, reason = liveness_detector.verify_liveness(frame, box, f"{payload.session_id}_{idx}")
        
        if not is_live:
            # Add proxy alert
            alerts.append({
                "face_index": idx,
                "reason": f"Liveness failed: {reason}",
                "confidence": float(score)
            })
            continue

        # 3. Get Face Embedding
        embeddings = emb_generator.get_embeddings(frame, [box])
        if not embeddings:
            continue
        
        current_embedding = embeddings[0]

        # 4. Compare with student database
        matched_student = None
        best_confidence = 0.0

        if supabase:
            try:
                # Fetch students enrolled in the subject of this session
                # For simplicity in this endpoint, we'll fetch all students with registered faces
                # In production, use session_id -> subject_id -> class_id -> students
                students_res = supabase.table("students").select("student_id, face_embedding").eq("face_registered", True).execute()
                students = students_res.data
                
                for student in students:
                    db_emb = student.get("face_embedding")
                    if db_emb:
                        is_match, conf = emb_generator.compare_embeddings(current_embedding, db_emb)
                        if is_match and conf > best_confidence:
                            best_confidence = conf
                            matched_student = student["student_id"]
                
                if matched_student:
                    # Insert into attendance table
                    try:
                        # Fetch subject_id from session
                        session_res = supabase.table("attendance_sessions").select("subject_id").eq("session_id", payload.session_id).single().execute()
                        subject_id = session_res.data.get("subject_id") if session_res.data else None
                        
                        if subject_id:
                            supabase.table("attendance").insert({
                                "session_id": payload.session_id,
                                "student_id": matched_student,
                                "subject_id": subject_id,
                                "status": "present",
                                "verified_by": "face",
                                "confidence_score": float(best_confidence)
                            }).execute()
                    except Exception as e:
                        # Might fail due to unique constraint if already marked present
                        logger.error(f"Error marking attendance: {e}")
                        
            except Exception as e:
                logger.error(f"Supabase DB error: {e}")
        else:
            # Mock mode: Assign a fake match
            matched_student = f"mock_student_{idx}"
            best_confidence = float(score)

        if matched_student:
            matches.append({
                "face_index": idx,
                "confidence": best_confidence,
                "box": box,
                "status": "present",
                "student_id": matched_student
            })
        else:
            alerts.append({
                "face_index": idx,
                "reason": "Unrecognized face",
                "confidence": 0.0
            })

    return {
        "success": True,
        "detected_count": len(faces),
        "matches": matches,
        "alerts": alerts
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
