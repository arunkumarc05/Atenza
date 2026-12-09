# Atenza – AI Attendance System using Face Recognition

Atenza is a smart attendance management platform designed for colleges and universities. The system utilizes Artificial Intelligence, Face Recognition, and secure institutional email authentication to automate attendance tracking, prevent proxy attendance, and provide real-time analytics for students, faculty, and administrators.

The project features a sleek, glassmorphic SaaS dashboard interface with complete dark/light mode compatibility.

---

## About & Live Deployment

* **Live Website:** [https://arunkumarc05.github.io/Atenza/](https://arunkumarc05.github.io/Atenza/)
* **Repository:** [https://github.com/arunkumarc05/Atenza](https://github.com/arunkumarc05/Atenza)
* **Deployment Pipeline:** Automated CI/CD via GitHub Actions (`.github/workflows/deploy.yml`) deploying the production Vite + React bundle to GitHub Pages on pushes to `main`.
* **Demo Portal Logins (Local Simulation Mode):**
  * **Admin:** `admin@college.edu` (any password)
  * **Faculty:** `faculty@college.edu` (any password)
  * **Student:** `student@college.edu` (any password)

---

## Technical Stack

* **Frontend**: React 19, TypeScript, Tailwind CSS v4, Framer Motion, React Router v7, TanStack React Query, Axios, Recharts, Lucide React.
* **Backend**: FastAPI (Python), Uvicorn, Pydantic, `psycopg2` connection pool, Supabase client fallback.
* **Database**: **Neon PostgreSQL** (serverless cloud PostgreSQL with 23 normalized tables, 7 analytical views, and PL/pgSQL triggers), Supabase optional support, and LocalStorage simulation fallback.
* **AI & Machine Learning**: OpenCV, MediaPipe Face Mesh, Face Recognition (`dlib` 128D embeddings), Eye Aspect Ratio (EAR) & PnP head-pose liveness verification.
* **Deployment**: GitHub Actions + GitHub Pages.

---

## Project Structure

```text
Atenza/
├── .github/
│   └── workflows/
│       └── deploy.yml        # GitHub Actions CI/CD to GitHub Pages
├── frontend/                 # React + TypeScript client SPA
│   ├── src/
│   │   ├── components/       # Reusable UI widgets
│   │   ├── pages/            # Landing, Auth, Student, Faculty, and Admin portals
│   │   ├── layouts/          # Shared sidebar & topbar DashboardLayout
│   │   ├── services/         # Supabase & LocalStorage mock database layer
│   │   └── store/            # AuthContext & role-based route protection
│   ├── package.json
│   ├── vite.config.ts
│   └── tailwind.config.js
├── backend/
│   ├── api/                  # Python FastAPI server (Neon Postgres + AI endpoints)
│   │   ├── main.py
│   │   └── .env.example
│   └── requirements.txt
├── AI/
│   ├── face_detection/       # MediaPipe face tracking scripts
│   ├── embeddings/           # 128D Face embedding calculations
│   └── liveness_detection/   # Blink trackers (Eye Aspect Ratio) & head pose
├── database/
│   └── schema.sql            # Complete PostgreSQL schema, seed data, views & triggers
├── docs/
│   └── documentation.md      # Biometric math & API specifications
└── README.md
```

---

## Key Features

1. **AI Face Recognition**: High-precision 128D facial embedding matching from live camera streams.
2. **Anti-Proxy Liveness Verification**: Tracks pupil blinks (Eye Aspect Ratio) and yaw/pitch rotation angles to prevent spoofing with printed photos or videos.
3. **Role-Based Portals**: Dedicated dashboards for **Administrators** (user approvals, attendance logs, analytics, timetable, audit logs, exports), **Faculty** (live attendance sessions, rotating QR backup, class reports), and **Students** (face registration, attendance history, low-attendance alerts).
4. **Institutional Email Lock**: Restricts login and enrollment emails strictly to `@college.edu`.
5. **QR Code Backup**: Projects rotating QR code keys (30s lifetime) on the faculty screen when camera devices are unavailable.
6. **Neon PostgreSQL Analytics**: Views and triggers (`student_attendance_summary`, `low_attendance_students`, `attendance_leaderboard`, `monthly_attendance`, `admin_dashboard`, `faculty_dashboard`, `attendance_export`) power real-time insights and notifications.

---

## Installation & Setup Guide

### Prerequisites
* [Node.js](https://nodejs.org/) (v20+)
* [Python](https://www.python.org/) (v3.10+)
* [Git](https://git-scm.com/)

### 1. Database Setup (Neon PostgreSQL / Supabase)
Create a Neon PostgreSQL database (or Supabase project) and execute the SQL script in `database/schema.sql` to create all 23 tables, 7 views, triggers, and seed data.

### 2. Frontend Configuration
Navigate to the `frontend/` directory and install packages:
```bash
cd frontend
npm install
```
*Note: On Windows PowerShell, use `npm.cmd install` if script execution policies restrict `npm`.*

Launch the frontend client:
```bash
npm run dev
```
*When cloud environment variables are omitted, Atenza automatically boots into a stateful Local Simulation Mode using LocalStorage for end-to-end testing.*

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

Configure `backend/api/.env` with your Neon connection string (`DATABASE_URL` or `NEON_DATABASE_URL`), then launch the FastAPI engine:
```bash
python api/main.py
```
The API server runs on `http://localhost:8000`.

---

## Environment Variables

| Variable | Location | Purpose |
| :--- | :--- | :--- |
| `DATABASE_URL` / `NEON_DATABASE_URL` | `backend/api/.env` | Neon PostgreSQL connection string |
| `VITE_SUPABASE_URL` | `frontend/.env` | Optional Supabase Cloud Instance URL |
| `VITE_SUPABASE_ANON_KEY` | `frontend/.env` | Optional Supabase Client Authorization Key |

---

## Future Roadmap
* **Offline Local Cache**: Synchronize database queries if the institutional network drops offline mid-lecture.
* **Push Notifications**: Direct notifications using mobile WebPush tokens when class sessions begin.
* **Auto-Schedule Sync**: Integrate with Outlook/Google Calendars to automatically fetch classroom codes.
