# Developer & Architectural Documentation

This document describes the mathematical principles, system data flows, API specifications, and architectural frameworks used in the **Atenza AI Attendance System**.

---

## 1. Biometric Liveness Verification Math

To prevent printed photos or video proxies, Atenza tracks two facial biometrics: Eye Aspect Ratio (EAR) and Head Pose Estimation.

### A. Eye Aspect Ratio (EAR)
EAR calculates the vertical eye aperture distance compared to horizontal length. Using facial landmark indicators, we monitor the following landmarks:
* $p_1, p_4$ are the horizontal corner points.
* $p_2, p_3$ and $p_5, p_6$ are the upper and lower vertical boundary points.

$$EAR = \frac{||p_2 - p_6|| + ||p_3 - p_5||}{2 \cdot ||p_1 - p_4||}$$

A normal open eye yields an EAR of $\sim 0.25$ to $0.40$. When a blink occurs, EAR drops rapidly below $0.20$.
A static photograph has a variance value $Var(EAR) \approx 0.00$ over time, allowing the system to flag it as a proxy.

### B. Head Pose Estimation (Yaw & Pitch)
We estimate head orientation by mapping 2D camera coordinates of critical facial landmarks (nose tip, chin, eye corners, mouth corners) to a rigid 3D standard head model.
We solve the **Perspective-n-Point (PnP)** problem:

$$s \begin{bmatrix} u \\ v \\ 1 \end{bmatrix} = K \begin{bmatrix} R & | & T \end{bmatrix} \begin{bmatrix} X_w \\ Y_w \\ Z_w \\ 1 \end{bmatrix}$$

Where:
* $K$ is the camera calibration matrix (focal length, center points).
* $\begin{bmatrix} R & | & T \end{bmatrix}$ are the Rotation and Translation vectors.
* $(u, v)$ are the 2D pixel coordinates, and $(X_w, Y_w, Z_w)$ are 3D coordinates.

Applying `cv2.solvePnP` gives rotation matrix vectors from which we extract Yaw (left/right rotation) and Pitch (up/down rotation) angles.
The system forces a dynamic head rotation verification check before matching faces.

---

## 2. API Endpoint Specification

All endpoints communicate using JSON and accept base64 JPEG screenshots.

### `POST /api/register-face-frame`
Registers face profile frames for embedding mapping.
* **Payload**:
  ```json
  {
    "student_id": "u4",
    "image": "data:image/jpeg;base64,...",
    "frame_index": 1
  }
  ```
* **Response**:
  ```json
  {
    "success": true,
    "face_detected": true,
    "message": "Frame 1 processed successfully.",
    "embedding_sample": [-0.1432, 0.0894, 0.1102, -0.0432, 0.0562]
  }
  ```

### `POST /api/detect-class-frame`
Processes classroom snapshots to match names.
* **Payload**:
  ```json
  {
    "session_id": "sess_2938",
    "image": "data:image/jpeg;base64,..."
  }
  ```
* **Response**:
  ```json
  {
    "success": true,
    "detected_count": 1,
    "matches": [
      {
        "face_index": 0,
        "confidence": 0.94,
        "box": [120, 80, 210, 210],
        "status": "present"
      }
    ],
    "alerts": []
  }
  ```

---

## 3. Local Mock Database Schema (LocalStorage)

When running offline without Cloud Supabase links, local state is stored in LocalStorage under the following JSON structures:

* `atenza_users`: Array of profile profiles.
* `atenza_sessions`: Active and archived faculty lecture scans.
* `atenza_attendance`: Attendance match log rows.
* `atenza_notifications`: Low-attendance alerts and messages.
