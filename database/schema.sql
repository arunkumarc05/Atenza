-- Database Schema for Atenza AI Attendance System
-- PostgreSQL & Supabase Compatible

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Drop tables if they exist (for clean migrations)
DROP TABLE IF EXISTS notifications CASCADE;
DROP TABLE IF EXISTS attendance CASCADE;
DROP TABLE IF EXISTS attendance_sessions CASCADE;
DROP TABLE IF EXISTS subjects CASCADE;
DROP TABLE IF EXISTS classes CASCADE;
DROP TABLE IF EXISTS admins CASCADE;
DROP TABLE IF EXISTS faculty CASCADE;
DROP TABLE IF EXISTS students CASCADE;
DROP TABLE IF EXISTS departments CASCADE;
DROP TABLE IF EXISTS profiles CASCADE;

-- Drop Enums if they exist
DROP TYPE IF EXISTS user_role CASCADE;
DROP TYPE IF EXISTS attendance_status CASCADE;

-- Create Roles & Status Enum Types
CREATE TYPE user_role AS ENUM ('student', 'faculty', 'admin');
CREATE TYPE attendance_status AS ENUM ('present', 'absent', 'late');

-- 1. DEPARTMENTS
CREATE TABLE departments (
    dept_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    dept_name VARCHAR(100) UNIQUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 2. CLASSES
CREATE TABLE classes (
    class_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    class_name VARCHAR(100) NOT NULL,
    dept_id UUID REFERENCES departments(dept_id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    UNIQUE(class_name, dept_id)
);

-- 3. PROFILES (Extends Supabase auth.users)
CREATE TABLE profiles (
    id UUID PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    role user_role NOT NULL DEFAULT 'student',
    status VARCHAR(50) DEFAULT 'approved', -- pending, approved, suspended
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 4. STUDENTS
CREATE TABLE students (
    student_id UUID PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
    reg_number VARCHAR(50) UNIQUE NOT NULL,
    dept_id UUID REFERENCES departments(dept_id) ON DELETE SET NULL,
    year INT NOT NULL,
    profile_image_url TEXT,
    face_registered BOOLEAN DEFAULT FALSE,
    face_embedding JSONB -- Stores facial feature vectors (128-dimensional embedding array)
);

-- 5. FACULTY
CREATE TABLE faculty (
    faculty_id UUID PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
    dept_id UUID REFERENCES departments(dept_id) ON DELETE SET NULL
);

-- 6. ADMINS
CREATE TABLE admins (
    admin_id UUID PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE
);

-- 7. SUBJECTS
CREATE TABLE subjects (
    subject_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    subject_name VARCHAR(100) NOT NULL,
    subject_code VARCHAR(20) UNIQUE NOT NULL,
    faculty_id UUID REFERENCES faculty(faculty_id) ON DELETE SET NULL,
    class_id UUID REFERENCES classes(class_id) ON DELETE CASCADE
);

-- 8. ATTENDANCE SESSIONS (Created by faculty to begin tracking)
CREATE TABLE attendance_sessions (
    session_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    subject_id UUID REFERENCES subjects(subject_id) ON DELETE CASCADE,
    faculty_id UUID REFERENCES faculty(faculty_id) ON DELETE CASCADE,
    date DATE NOT NULL DEFAULT CURRENT_DATE,
    start_time TIME NOT NULL DEFAULT CURRENT_TIME,
    end_time TIME,
    status VARCHAR(20) DEFAULT 'active', -- active, paused, completed
    qr_code_token VARCHAR(255),          -- For QR backup scans
    qr_expires_at TIMESTAMP WITH TIME ZONE
);

-- 9. ATTENDANCE RECORDS
CREATE TABLE attendance (
    attendance_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id UUID REFERENCES attendance_sessions(session_id) ON DELETE CASCADE,
    student_id UUID REFERENCES students(student_id) ON DELETE CASCADE,
    subject_id UUID REFERENCES subjects(subject_id) ON DELETE CASCADE,
    date DATE NOT NULL DEFAULT CURRENT_DATE,
    time TIME NOT NULL DEFAULT CURRENT_TIME,
    status attendance_status NOT NULL DEFAULT 'present',
    verified_by VARCHAR(50) NOT NULL DEFAULT 'face', -- face, qr, manual
    confidence_score FLOAT,                           -- confidence from AI match
    detected_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    UNIQUE(session_id, student_id)
);

-- 10. NOTIFICATIONS
CREATE TABLE notifications (
    notification_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    title VARCHAR(150) NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create index for faster querying
CREATE INDEX idx_attendance_student ON attendance(student_id);
CREATE INDEX idx_attendance_session ON attendance(session_id);
CREATE INDEX idx_profiles_role ON profiles(role);
CREATE INDEX idx_students_reg ON students(reg_number);
