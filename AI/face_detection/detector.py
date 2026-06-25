import cv2
import logging

logger = logging.getLogger("atenza.ai.detector")

try:
    import mediapipe as mp
    MEDIAPIPE_AVAILABLE = True
except ImportError:
    MEDIAPIPE_AVAILABLE = False
    logger.warning("MediaPipe not available. Face detection will fall back to OpenCV Haar Cascades.")

class FaceDetector:
    def __init__(self):
        self.mp_face_detection = None
        self.face_detection = None
        self.cascade = None

        if MEDIAPIPE_AVAILABLE:
            try:
                self.mp_face_detection = mp.solutions.face_detection
                self.face_detection = self.mp_face_detection.FaceDetection(
                    model_selection=0, min_detection_confidence=0.5
                )
                logger.info("MediaPipe Face Detection initialized successfully.")
            except Exception as e:
                logger.error(f"Failed to initialize MediaPipe Face Detection: {e}. Falling back to Haar Cascades.")
                self.setup_fallback()
        else:
            self.setup_fallback()

    def setup_fallback(self):
        cascade_path = cv2.data.haarcascades + 'haarcascade_frontalface_default.xml'
        self.cascade = cv2.CascadeClassifier(cascade_path)
        if self.cascade.empty():
            logger.error("Haar Cascade xml could not be loaded!")
        else:
            logger.info("OpenCV Haar Cascade Face Detector initialized successfully.")

    def detect_faces(self, frame):
        """
        Detects faces in a frame.
        Returns:
            list of dict: [{'box': (x, y, w, h), 'confidence': score}]
        """
        if frame is None:
            return []

        h, w, _ = frame.shape
        results = []

        # Try MediaPipe first
        if self.face_detection is not None:
            try:
                rgb_frame = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
                mp_results = self.face_detection.process(rgb_frame)

                if mp_results.detections:
                    for detection in mp_results.detections:
                        bbox = detection.location_data.relative_bounding_box
                        x = int(bbox.xmin * w)
                        y = int(bbox.ymin * h)
                        width = int(bbox.width * w)
                        height = int(bbox.height * h)
                        
                        # Clip boundaries
                        x = max(0, x)
                        y = max(0, y)
                        width = min(width, w - x)
                        height = min(height, h - y)

                        score = detection.score[0] if detection.score else 0.8
                        results.append({
                            'box': (x, y, width, height),
                            'confidence': float(score)
                        })
                    return results
            except Exception as e:
                logger.error(f"MediaPipe inference failed: {e}. Attempting Haar Cascade fallback.")

        # Fallback to Haar Cascade
        if self.cascade is not None:
            try:
                gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
                faces = self.cascade.detectMultiScale(
                    gray, scaleFactor=1.1, minNeighbors=5, minSize=(30, 30)
                )
                for (x, y, width, height) in faces:
                    results.append({
                        'box': (int(x), int(y), int(width), int(height)),
                        'confidence': 0.75  # Constant confidence for Haar Cascade
                    })
            except Exception as e:
                logger.error(f"Haar Cascade inference failed: {e}")

        return results

    def close(self):
        if self.face_detection is not None:
            self.face_detection.close()
