import cv2
import numpy as np
import logging
import hashlib

logger = logging.getLogger("atenza.ai.embeddings")

try:
    import face_recognition
    FACE_REC_AVAILABLE = True
except ImportError:
    FACE_REC_AVAILABLE = False
    logger.warning("face_recognition library not available. Embedding generator will run in fallback simulation mode.")

class EmbeddingGenerator:
    def __init__(self):
        if FACE_REC_AVAILABLE:
            logger.info("face_recognition library loaded successfully.")
        else:
            logger.info("Using pixel-hash simulator for face embeddings.")

    def get_embeddings(self, frame, boxes):
        """
        Generates 128-dimensional embeddings for detected faces.
        Args:
            frame: Numpy BGR image.
            boxes: List of bounding boxes as (x, y, w, h).
        Returns:
            list of list of float: 128D float vectors.
        """
        if frame is None or not boxes:
            return []

        embeddings = []
        h, w, _ = frame.shape

        if FACE_REC_AVAILABLE:
            try:
                rgb_frame = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
                # Convert (x, y, w, h) to face_recognition CSS format: (top, right, bottom, left)
                css_boxes = []
                for (x, y, bw, bh) in boxes:
                    # Clip coordinates
                    top = max(0, int(y))
                    right = min(w, int(x + bw))
                    bottom = min(h, int(y + bh))
                    left = max(0, int(x))
                    css_boxes.append((top, right, bottom, left))

                encodings = face_recognition.face_encodings(rgb_frame, css_boxes)
                for enc in encodings:
                    embeddings.append(enc.tolist())
                return embeddings
            except Exception as e:
                logger.error(f"face_recognition encoding failed: {e}. Falling back to simulation.")

        # Fallback simulation: Generate deterministic embedding from face pixels
        for (x, y, bw, bh) in boxes:
            try:
                # Clip box
                x_start, y_start = max(0, int(x)), max(0, int(y))
                x_end, y_end = min(w, int(x + bw)), min(h, int(y + bh))

                if x_end - x_start < 10 or y_end - y_start < 10:
                    embeddings.append(np.zeros(128).tolist())
                    continue

                # Crop face and resize to 32x32
                face_crop = frame[y_start:y_end, x_start:x_end]
                face_gray = cv2.cvtColor(face_crop, cv2.COLOR_BGR2GRAY)
                face_resized = cv2.resize(face_gray, (32, 32))
                
                # Compute pixel features + MD5 hash to build a semi-stable embedding
                pixel_vector = face_resized.flatten().astype(float) / 255.0
                
                # We want 128 elements. 32x32 = 1024. Downsample it to 128 by averaging blocks of 8 elements.
                feature_128 = pixel_vector.reshape(128, 8).mean(axis=1)
                
                # Add L2 normalization
                norm = np.linalg.norm(feature_128)
                if norm > 0:
                    feature_128 = feature_128 / norm
                
                embeddings.append(feature_128.tolist())
            except Exception as e:
                logger.error(f"Failed to generate mock embedding for face: {e}")
                embeddings.append(np.zeros(128).tolist())

        return embeddings

    def compare_embeddings(self, emb1, emb2, threshold=0.6):
        """
        Compares two 128D embeddings.
        Returns:
            bool: True if matched, False otherwise.
            float: Similarity/confidence score.
        """
        e1 = np.array(emb1)
        e2 = np.array(emb2)
        
        # Euclidean distance
        dist = np.linalg.norm(e1 - e2)
        
        # In face_recognition, a distance < 0.6 is a match.
        # Confidence score maps distance [0, 1.2] to [1.0, 0.0]
        confidence = max(0.0, min(1.0, 1.0 - (dist / 1.2)))
        
        # Match if distance is less than threshold
        match = bool(dist < threshold)
        return match, confidence
