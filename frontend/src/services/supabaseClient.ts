import { createClient } from '@supabase/supabase-js';

// Read env variables
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Determine if we should run in mock/local simulation mode
export const IS_MOCK_MODE = !supabaseUrl || !supabaseAnonKey;

if (IS_MOCK_MODE) {
  console.warn("Atenza is running in LOCAL SIMULATION mode. All changes will be saved to LocalStorage.");
}

export const supabase = !IS_MOCK_MODE 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null as any;

// ==========================================
// LOCAL STORAGE MOCK DATABASE IMPLEMENTATION
// ==========================================

const getStored = (key: string, defaultValue: any) => {
  const data = localStorage.getItem(key);
  if (!data) {
    localStorage.setItem(key, JSON.stringify(defaultValue));
    return defaultValue;
  }
  return JSON.parse(data);
};

const setStored = (key: string, value: any) => {
  localStorage.setItem(key, JSON.stringify(value));
};

// Seed Data
const DEFAULT_DEPARTMENTS = [
  { dept_id: 'd1', dept_name: 'Computer Science & Engineering' },
  { dept_id: 'd2', dept_name: 'Information Technology' },
  { dept_id: 'd3', dept_name: 'Electronics & Communication' }
];

const DEFAULT_CLASSES = [
  { class_id: 'c1', class_name: 'CSE Section A - 3rd Year', dept_id: 'd1' },
  { class_id: 'c2', class_name: 'CSE Section B - 3rd Year', dept_id: 'd1' },
  { class_id: 'c3', class_name: 'IT Section A - 2nd Year', dept_id: 'd2' }
];

const DEFAULT_USERS = [
  // Admins
  { id: 'u1', email: 'admin@college.edu', name: 'Dr. Sarah Jenkins', role: 'admin', status: 'approved' },
  // Faculty
  { id: 'u2', email: 'faculty@college.edu', name: 'Prof. Alan Turing', role: 'faculty', status: 'approved', dept_id: 'd1' },
  { id: 'u3', email: 'hopper@college.edu', name: 'Dr. Grace Hopper', role: 'faculty', status: 'approved', dept_id: 'd2' },
  // Students
  { id: 'u4', email: 'student@college.edu', name: 'Alex Rivera', role: 'student', status: 'approved', reg_number: 'RA2311047010001', dept_id: 'd1', year: 3, face_registered: true },
  { id: 'u5', email: 'johndoe@college.edu', name: 'John Doe', role: 'student', status: 'approved', reg_number: 'RA2311047010002', dept_id: 'd1', year: 3, face_registered: false },
  { id: 'u6', email: 'janedoe@college.edu', name: 'Jane Doe', role: 'student', status: 'pending', reg_number: 'RA2311047010003', dept_id: 'd2', year: 2, face_registered: false }
];

const DEFAULT_SUBJECTS = [
  { subject_id: 's1', subject_name: 'Artificial Intelligence', subject_code: 'CS301', faculty_id: 'u2', class_id: 'c1' },
  { subject_id: 's2', subject_name: 'Computer Networks', subject_code: 'CS302', faculty_id: 'u2', class_id: 'c1' },
  { subject_id: 's3', subject_name: 'Database Management Systems', subject_code: 'IT201', faculty_id: 'u3', class_id: 'c3' }
];

const DEFAULT_SESSIONS = [
  { 
    session_id: 'sess1', 
    subject_id: 's1', 
    faculty_id: 'u2', 
    date: new Date().toISOString().split('T')[0], 
    start_time: '09:00:00', 
    end_time: '10:00:00', 
    status: 'completed',
    qr_code_token: 'signed_qr_session_1',
    qr_expires_at: new Date(Date.now() + 3600000).toISOString()
  },
  { 
    session_id: 'sess2', 
    subject_id: 's2', 
    faculty_id: 'u2', 
    date: new Date().toISOString().split('T')[0], 
    start_time: '11:00:00', 
    end_time: null, 
    status: 'active',
    qr_code_token: 'signed_qr_session_2',
    qr_expires_at: new Date(Date.now() + 3600000).toISOString()
  }
];

const DEFAULT_ATTENDANCE = [
  { attendance_id: 'a1', session_id: 'sess1', student_id: 'u4', subject_id: 's1', date: new Date().toISOString().split('T')[0], time: '09:05:00', status: 'present', verified_by: 'face', confidence_score: 0.94 },
  { attendance_id: 'a2', session_id: 'sess1', student_id: 'u5', subject_id: 's1', date: new Date().toISOString().split('T')[0], time: '09:12:00', status: 'present', verified_by: 'qr', confidence_score: null }
];

const DEFAULT_NOTIFICATIONS = [
  { notification_id: 'n1', user_id: 'u4', title: 'Attendance Marked', message: 'Your attendance for Artificial Intelligence was marked successfully.', is_read: false, created_at: new Date().toISOString() },
  { notification_id: 'n2', user_id: 'u4', title: 'Low Attendance Alert', message: 'Your attendance in Database Management Systems is currently 65%, which is below the required 75%.', is_read: false, created_at: new Date(Date.now() - 86400000).toISOString() }
];

// Mock DB Initializer
export const mockDb = {
  getDepartments: () => getStored('atenza_departments', DEFAULT_DEPARTMENTS),
  setDepartments: (data: any) => setStored('atenza_departments', data),

  getClasses: () => getStored('atenza_classes', DEFAULT_CLASSES),
  setClasses: (data: any) => setStored('atenza_classes', data),

  getUsers: () => getStored('atenza_users', DEFAULT_USERS),
  setUsers: (data: any) => setStored('atenza_users', data),

  getSubjects: () => getStored('atenza_subjects', DEFAULT_SUBJECTS),
  setSubjects: (data: any) => setStored('atenza_subjects', data),

  getSessions: () => getStored('atenza_sessions', DEFAULT_SESSIONS),
  setSessions: (data: any) => setStored('atenza_sessions', data),

  getAttendance: () => getStored('atenza_attendance', DEFAULT_ATTENDANCE),
  setAttendance: (data: any) => setStored('atenza_attendance', data),

  getNotifications: () => getStored('atenza_notifications', DEFAULT_NOTIFICATIONS),
  setNotifications: (data: any) => setStored('atenza_notifications', data),
};
