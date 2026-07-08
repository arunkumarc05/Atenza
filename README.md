# Atenza – AI Attendance System using Face Recognition

Atenza is a smart attendance management platform designed for colleges and universities. The system utilizes Artificial Intelligence, Face Recognition, and secure institutional email authentication to automate attendance tracking, prevent proxy attendance, and provide real-time analytics for students, faculty, and administrators.

The project features a sleek, glassmorphic SaaS dashboard interface with complete dark/light mode compatibility.

---

## Technical Stack

* **Frontend**: React.js, TypeScript, Tailwind CSS, Framer Motion, React Router, React Query, Axios, Recharts.
* **Backend**: FastAPI (Python), Supabase (Auth, Storage, Edge Functions).
* **Database**: PostgreSQL (Supabase cloud database).
* **AI & Machine Learning**: OpenCV, MediaPipe Face Mesh, Face Recognition (dlib).

---

## Project Structure

```text
Atenza/
├── frontend/                 # React client SPA
│   ├── src/
│   │   ├── components/       # Reusable UI widgets
│   │   ├── pages/            # View pages (Landing, Dashboards, History)
│   │   ├── layouts/          # Common viewport structures (Sidebar frame)
│   │   ├── services/         # Axios and Supabase connections
│   │   └── store/            # Auth and session context providers
│   ├── package.json
│   └── tailwind.config.js
├── backend/
│   └── api/                  # Python FastAPI server
│       └── main.py
├── AI/
│   ├── face_detection/       # MediaPipe face tracking scripts
│   ├── embeddings/           # 128D Face embedding calculations
│   └── liveness_detection/   # Blink trackers (Eye Aspect Ratio)
├── database/
│   └── schema.sql            # SQL schema configurations
└── README.md
```

---

## Key Features

1. **AI Face Recognition**: High-precision vector matching from live camera streams.
2. **Anti-Proxy Liveness Verification**: Tracks pupil blinks (Eye Aspect Ratio) and yaw/pitch rotation angles to prevent spoofing with printed photos or videos.
3. **Institutional Lock**: Restricts signup email domains strictly to `@college.edu`.
4. **QR Code Backup**: Projects rotating QR code keys (30s lifetime) on the faculty screen if student camera devices fail.
5. **Interactive Analytics**: Monthly and class performance heatmaps using Recharts.
6. **Auditable Reports**: Download sheets instantly to Excel, PDF, or CSV.

---

## Installation & Setup Guide

### Prerequisites
* [Node.js](https://nodejs.org/) (v18+)
* [Python](https://www.python.org/) (v3.9 - v3.12)
* [Git](https://git-scm.com/)

### 1. Database Setup (Supabase / Postgres)
Create a Supabase project and execute the SQL script in `database/schema.sql` inside the Supabase SQL Editor.

### 2. Frontend Configuration
Navigate to the `frontend/` directory and install packages:
```bash
cd frontend
npm install
```
*Note: If Windows security settings block script execution, run scripts using explicit CMD extensions:*
```powershell
npm.cmd install
```

Create a `.env` file in the `frontend` folder:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```
*If environment variables are omitted, Atenza automatically boots into a stateful Local Mock Mode, utilizing LocalStorage to run E2E simulations without cloud requirements.*

Launch the frontend client:
```bash
npm run dev
# Or on Windows:
npm.cmd run dev
```

### 3. Python AI Backend Configuration
Create a virtual environment and install the required modules:
```bash
cd backend
python -m venv venv
# Activate on Windows:
.\venv\Scripts\activate
# Activate on Linux/macOS:
source venv/bin/activate

pip install -r requirements.txt
```

Launch the FastAPI engine:
```bash
python api/main.py
```
The server will run on `http://localhost:8000`.

---

## Environment Variables

| Variable | Location | Purpose |
| :--- | :--- | :--- |
| `VITE_SUPABASE_URL` | `frontend/.env` | Supabase Cloud Instance URL |
| `VITE_SUPABASE_ANON_KEY` | `frontend/.env` | Supabase Client Authorization Key |

---

## Future Roadmap
* **Offline Local Cache**: Synchronize database queries if the institutional network drops offline mid-lecture.
* **Push Notifications**: Direct notifications using mobile WebPush tokens when class sessions begin.
* **Auto-Schedule Sync**: Integrate with Outlook/Google Calendars to automatically fetch classroom codes.

