-- Atenza - AI Attendance System
-- 01_database_schema.sql

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE departments(
 department_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 name VARCHAR(100) UNIQUE NOT NULL,
 code VARCHAR(20) UNIQUE NOT NULL,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE academic_years(
 year_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 year_name VARCHAR(20) UNIQUE NOT NULL,
 active BOOLEAN DEFAULT TRUE
);

CREATE TABLE semesters(
 semester_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 year_id UUID REFERENCES academic_years(year_id),
 semester_no INT NOT NULL,
 name VARCHAR(50)
);

CREATE TABLE roles(
 role_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 role_name VARCHAR(30) UNIQUE
);

CREATE TABLE admins(
 admin_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 name VARCHAR(100),
 email VARCHAR(120) UNIQUE,
 password_hash TEXT,
 role_id UUID REFERENCES roles(role_id)
);

CREATE TABLE faculty(
 faculty_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 employee_code VARCHAR(20) UNIQUE,
 name VARCHAR(100),
 email VARCHAR(120) UNIQUE,
 phone VARCHAR(20),
 department_id UUID REFERENCES departments(department_id),
 designation VARCHAR(80),
 password_hash TEXT,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE students(
 student_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 register_no VARCHAR(25) UNIQUE,
 name VARCHAR(120),
 email VARCHAR(120) UNIQUE,
 phone VARCHAR(20),
 department_id UUID REFERENCES departments(department_id),
 year_id UUID REFERENCES academic_years(year_id),
 semester_id UUID REFERENCES semesters(semester_id),
 section VARCHAR(5),
 profile_photo TEXT,
 password_hash TEXT,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE classrooms(
 classroom_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 room_no VARCHAR(30),
 block_name VARCHAR(50),
 capacity INT
);

CREATE TABLE subjects(
 subject_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 subject_code VARCHAR(20) UNIQUE,
 subject_name VARCHAR(120),
 credits INT,
 department_id UUID REFERENCES departments(department_id),
 semester_id UUID REFERENCES semesters(semester_id)
);

CREATE TABLE faculty_subjects(
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 faculty_id UUID REFERENCES faculty(faculty_id),
 subject_id UUID REFERENCES subjects(subject_id)
);

CREATE TABLE class_schedules(
 schedule_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 subject_id UUID REFERENCES subjects(subject_id),
 faculty_id UUID REFERENCES faculty(faculty_id),
 classroom_id UUID REFERENCES classrooms(classroom_id),
 day_of_week VARCHAR(20),
 start_time TIME,
 end_time TIME
);

CREATE TABLE enrollments(
 enrollment_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 student_id UUID REFERENCES students(student_id),
 subject_id UUID REFERENCES subjects(subject_id),
 UNIQUE(student_id,subject_id)
);

CREATE TABLE attendance_sessions(
 session_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 subject_id UUID REFERENCES subjects(subject_id),
 faculty_id UUID REFERENCES faculty(faculty_id),
 classroom_id UUID REFERENCES classrooms(classroom_id),
 session_date DATE,
 start_time TIME,
 end_time TIME,
 status VARCHAR(20)
);

CREATE TABLE attendance_records(
 attendance_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 session_id UUID REFERENCES attendance_sessions(session_id) ON DELETE CASCADE,
 student_id UUID REFERENCES students(student_id),
 attendance_status VARCHAR(20),
 marked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 UNIQUE(session_id,student_id)
);

CREATE TABLE face_registrations(
 registration_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 student_id UUID UNIQUE REFERENCES students(student_id),
 image_count INT DEFAULT 20,
 verified BOOLEAN DEFAULT FALSE,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE face_embeddings(
 embedding_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 student_id UUID UNIQUE REFERENCES students(student_id),
 embedding_data TEXT,
 model_version VARCHAR(30)
);

CREATE TABLE leave_requests(
 leave_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 student_id UUID REFERENCES students(student_id),
 from_date DATE,
 to_date DATE,
 reason TEXT,
 status VARCHAR(20)
);

CREATE TABLE notifications(
 notification_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 user_email VARCHAR(120),
 title VARCHAR(150),
 message TEXT,
 is_read BOOLEAN DEFAULT FALSE,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE announcements(
 announcement_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 faculty_id UUID REFERENCES faculty(faculty_id),
 title VARCHAR(200),
 content TEXT,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE exams(
 exam_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 subject_id UUID REFERENCES subjects(subject_id),
 exam_name VARCHAR(100),
 exam_date DATE
);

CREATE TABLE exam_results(
 result_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 exam_id UUID REFERENCES exams(exam_id),
 student_id UUID REFERENCES students(student_id),
 marks NUMERIC(5,2),
 grade VARCHAR(5)
);

CREATE TABLE achievements(
 achievement_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 student_id UUID REFERENCES students(student_id),
 title VARCHAR(120),
 description TEXT,
 earned_at DATE
);

CREATE TABLE audit_logs(
 log_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 actor_email VARCHAR(120),
 action TEXT,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_students_department ON students(department_id);
CREATE INDEX idx_attendance_student ON attendance_records(student_id);
CREATE INDEX idx_attendance_session ON attendance_records(session_id);
-- Atenza
-- 02_seed_data.sql

-- Roles
INSERT INTO roles(role_name) VALUES
('Admin'),
('Faculty'),
('Student')
ON CONFLICT DO NOTHING;

-- Departments
INSERT INTO departments(name,code) VALUES
('Computer Science Engineering','CSE'),
('Artificial Intelligence','AI'),
('Information Technology','IT'),
('Electronics and Communication Engineering','ECE'),
('Electrical and Electronics Engineering','EEE'),
('Mechanical Engineering','MECH'),
('Civil Engineering','CIVIL'),
('Business Administration','MBA')
ON CONFLICT DO NOTHING;

-- Academic Years
INSERT INTO academic_years(year_name) VALUES
('2025-2026'),
('2026-2027'),
('2027-2028'),
('2028-2029')
ON CONFLICT DO NOTHING;

-- Semesters
INSERT INTO semesters(year_id,semester_no,name)
SELECT y.year_id,s.sem_no,'Semester '||s.sem_no
FROM academic_years y
CROSS JOIN (VALUES (1),(2),(3),(4),(5),(6),(7),(8)) AS s(sem_no)
WHERE y.year_name='2025-2026'
ON CONFLICT DO NOTHING;

-- Admin
INSERT INTO admins(name,email,password_hash,role_id)
SELECT
'System Administrator',
'admin@college.edu',
'admin123',
r.role_id
FROM roles r
WHERE r.role_name='Admin';

-- Faculty
INSERT INTO faculty(employee_code,name,email,phone,department_id,designation,password_hash)
SELECT
'EMP'||LPAD(g::text,3,'0'),
'Faculty '||g,
'faculty'||g||'@college.edu',
'987650'||LPAD(g::text,4,'0'),
d.department_id,
'Assistant Professor',
'password'
FROM generate_series(1,50) g
CROSS JOIN LATERAL (
SELECT department_id
FROM departments
ORDER BY random()
LIMIT 1
)d;

-- Students
INSERT INTO students
(register_no,name,email,phone,department_id,year_id,semester_id,section,password_hash)
SELECT
'RA2511'||LPAD(g::text,4,'0'),
'Student '||g,
'ra2511'||LPAD(g::text,4,'0')||'@college.edu',
'90000'||LPAD(g::text,5,'0'),
d.department_id,
y.year_id,
s.semester_id,
CHR(65+(g%4)),
'password'
FROM generate_series(1,500) g
CROSS JOIN LATERAL(
SELECT department_id FROM departments ORDER BY random() LIMIT 1
)d
CROSS JOIN LATERAL(
SELECT year_id FROM academic_years WHERE year_name='2025-2026' LIMIT 1
)y
CROSS JOIN LATERAL(
SELECT semester_id FROM semesters ORDER BY random() LIMIT 1
)s;

-- Classrooms
INSERT INTO classrooms(room_no,block_name,capacity)
SELECT
'R-'||g,
CASE WHEN g<=10 THEN 'A Block'
WHEN g<=20 THEN 'B Block'
ELSE 'C Block' END,
60
FROM generate_series(101,130) g;

-- Subjects
INSERT INTO subjects(subject_code,subject_name,credits,department_id,semester_id)
SELECT
'SUB'||LPAD(g::text,3,'0'),
'Subject '||g,
4,
d.department_id,
s.semester_id
FROM generate_series(1,80) g
CROSS JOIN LATERAL(
SELECT department_id FROM departments ORDER BY random() LIMIT 1
)d
CROSS JOIN LATERAL(
SELECT semester_id FROM semesters ORDER BY random() LIMIT 1
)s;

-- Faculty Subject Mapping
INSERT INTO faculty_subjects(faculty_id,subject_id)
SELECT
f.faculty_id,
s.subject_id
FROM faculty f
JOIN LATERAL(
SELECT subject_id FROM subjects ORDER BY random() LIMIT 2
)s ON TRUE;

-- Enrollments
INSERT INTO enrollments(student_id,subject_id)
SELECT
st.student_id,
su.subject_id
FROM students st
JOIN LATERAL(
SELECT subject_id FROM subjects ORDER BY random() LIMIT 6
)su ON TRUE
ON CONFLICT DO NOTHING;
-- Atenza
-- 03_attendance_seed.sql

-- Attendance Sessions (1000 sessions)
INSERT INTO attendance_sessions(
    subject_id,
    faculty_id,
    classroom_id,
    session_date,
    start_time,
    end_time,
    status
)
SELECT
    (SELECT subject_id FROM subjects ORDER BY random() LIMIT 1),
    (SELECT faculty_id FROM faculty ORDER BY random() LIMIT 1),
    (SELECT classroom_id FROM classrooms ORDER BY random() LIMIT 1),
    CURRENT_DATE - ((random()*180)::int),
    TIME '09:00' + ((random()*6)::int || ' hours')::interval,
    TIME '10:00' + ((random()*6)::int || ' hours')::interval,
    'Completed'
FROM generate_series(1,1000);

-- Attendance Records
INSERT INTO attendance_records(
    session_id,
    student_id,
    attendance_status
)
SELECT
    s.session_id,
    st.student_id,
    CASE
        WHEN random() < 0.82 THEN 'Present'
        WHEN random() < 0.90 THEN 'Late'
        WHEN random() < 0.97 THEN 'Medical Leave'
        ELSE 'Absent'
    END
FROM attendance_sessions s
CROSS JOIN LATERAL(
    SELECT student_id
    FROM students
    ORDER BY random()
    LIMIT 80
) st
ON CONFLICT DO NOTHING;

-- Face Registrations
INSERT INTO face_registrations(
    student_id,
    image_count,
    verified
)
SELECT
    student_id,
    25,
    TRUE
FROM students
ON CONFLICT DO NOTHING;

-- Face Embeddings
INSERT INTO face_embeddings(
    student_id,
    embedding_data,
    model_version
)
SELECT
    student_id,
    md5(random()::text)||md5(clock_timestamp()::text),
    'FaceNet-v1'
FROM students
ON CONFLICT DO NOTHING;

-- Notifications
INSERT INTO notifications(
    user_email,
    title,
    message
)
SELECT
    email,
    'Attendance Update',
    CASE
        WHEN random() < 0.5
        THEN 'Attendance marked successfully.'
        ELSE 'Your attendance is below 75%.'
    END
FROM students
ORDER BY random()
LIMIT 1000;

-- Leave Requests
INSERT INTO leave_requests(
    student_id,
    from_date,
    to_date,
    reason,
    status
)
SELECT
    student_id,
    CURRENT_DATE - ((random()*90)::int),
    CURRENT_DATE - ((random()*90)::int) + 2,
    'Medical Leave',
    CASE
        WHEN random() < 0.7 THEN 'Approved'
        ELSE 'Pending'
    END
FROM students
ORDER BY random()
LIMIT 200;

-- Announcements
INSERT INTO announcements(
    faculty_id,
    title,
    content
)
SELECT
    faculty_id,
    'Class Update',
    'Please attend tomorrow''s class on time.'
FROM faculty
LIMIT 50;

-- Exams
INSERT INTO exams(
    subject_id,
    exam_name,
    exam_date
)
SELECT
    subject_id,
    'Mid Semester Examination',
    CURRENT_DATE + ((random()*60)::int)
FROM subjects;

-- Exam Results
INSERT INTO exam_results(
    exam_id,
    student_id,
    marks,
    grade
)
SELECT
    e.exam_id,
    s.student_id,
    round((40 + random()*60)::numeric,2),
    CASE
        WHEN random()>0.9 THEN 'O'
        WHEN random()>0.75 THEN 'A'
        WHEN random()>0.55 THEN 'B'
        WHEN random()>0.35 THEN 'C'
        ELSE 'D'
    END
FROM exams e
JOIN LATERAL(
    SELECT student_id
    FROM students
    ORDER BY random()
    LIMIT 50
) s ON TRUE;

-- Achievements
INSERT INTO achievements(
    student_id,
    title,
    description,
    earned_at
)
SELECT
    student_id,
    'Perfect Attendance',
    'Awarded for excellent attendance.',
    CURRENT_DATE
FROM students
ORDER BY random()
LIMIT 100;

-- Audit Logs
INSERT INTO audit_logs(
    actor_email,
    action
)
VALUES
('admin@college.edu','Initial database seeded successfully.');
-- Atenza
-- 04_functions_views.sql

-- ==========================
-- Attendance Percentage View
-- ==========================
CREATE OR REPLACE VIEW student_attendance_summary AS
SELECT
    s.student_id,
    s.register_no,
    s.name,
    COUNT(ar.attendance_id) AS total_classes,
    COUNT(*) FILTER (WHERE ar.attendance_status='Present') AS present_classes,
    ROUND(
        COALESCE(
            COUNT(*) FILTER (WHERE ar.attendance_status='Present')::numeric
            / NULLIF(COUNT(ar.attendance_id),0) * 100,
        0),2
    ) AS attendance_percentage
FROM students s
LEFT JOIN attendance_records ar
ON s.student_id=ar.student_id
GROUP BY s.student_id,s.register_no,s.name;

-- ==========================
-- Low Attendance
-- ==========================
CREATE OR REPLACE VIEW low_attendance_students AS
SELECT *
FROM student_attendance_summary
WHERE attendance_percentage < 75;

-- ==========================
-- Faculty Dashboard
-- ==========================
CREATE OR REPLACE VIEW faculty_dashboard AS
SELECT
    f.faculty_id,
    f.name,
    COUNT(DISTINCT fs.subject_id) AS total_subjects,
    COUNT(DISTINCT ats.session_id) AS total_sessions
FROM faculty f
LEFT JOIN faculty_subjects fs
ON f.faculty_id=fs.faculty_id
LEFT JOIN attendance_sessions ats
ON ats.faculty_id=f.faculty_id
GROUP BY f.faculty_id,f.name;

-- ==========================
-- Admin Dashboard
-- ==========================
CREATE OR REPLACE VIEW admin_dashboard AS
SELECT
    (SELECT COUNT(*) FROM students) total_students,
    (SELECT COUNT(*) FROM faculty) total_faculty,
    (SELECT COUNT(*) FROM departments) total_departments,
    (SELECT COUNT(*) FROM attendance_sessions) total_sessions,
    (SELECT COUNT(*) FROM attendance_records) total_attendance;

-- ==========================
-- Monthly Attendance
-- ==========================
CREATE OR REPLACE VIEW monthly_attendance AS
SELECT
    DATE_TRUNC('month',marked_at) month,
    attendance_status,
    COUNT(*) total
FROM attendance_records
GROUP BY DATE_TRUNC('month',marked_at),attendance_status
ORDER BY month;

-- ==========================
-- Leaderboard
-- ==========================
CREATE OR REPLACE VIEW attendance_leaderboard AS
SELECT *
FROM student_attendance_summary
ORDER BY attendance_percentage DESC,total_classes DESC;

-- ==========================
-- Trigger Function
-- ==========================
CREATE OR REPLACE FUNCTION create_attendance_notification()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
 student_email TEXT;
BEGIN
 SELECT email INTO student_email
 FROM students
 WHERE student_id=NEW.student_id;

 INSERT INTO notifications(
     user_email,
     title,
     message
 )
 VALUES(
     student_email,
     'Attendance Marked',
     'Your attendance has been recorded successfully.'
 );

 RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_attendance_notification
ON attendance_records;

CREATE TRIGGER trg_attendance_notification
AFTER INSERT
ON attendance_records
FOR EACH ROW
EXECUTE FUNCTION create_attendance_notification();

-- ==========================
-- Audit Log Trigger
-- ==========================
CREATE OR REPLACE FUNCTION attendance_audit()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
 INSERT INTO audit_logs(actor_email,action)
 VALUES(
   'system',
   'Attendance inserted for student '||NEW.student_id
 );
 RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_attendance_audit
ON attendance_records;

CREATE TRIGGER trg_attendance_audit
AFTER INSERT
ON attendance_records
FOR EACH ROW
EXECUTE FUNCTION attendance_audit();

-- ==========================
-- Export View
-- ==========================
CREATE OR REPLACE VIEW attendance_export AS
SELECT
 s.register_no,
 s.name,
 d.name AS department,
 ar.attendance_status,
 ats.session_date,
 ats.start_time
FROM attendance_records ar
JOIN students s
ON s.student_id=ar.student_id
JOIN departments d
ON d.department_id=s.department_id
JOIN attendance_sessions ats
ON ats.session_id=ar.session_id;

-- Helpful indexes
CREATE INDEX IF NOT EXISTS idx_student_email ON students(email);
CREATE INDEX IF NOT EXISTS idx_faculty_email ON faculty(email);
CREATE INDEX IF NOT EXISTS idx_notifications_email ON notifications(user_email);

-- End of Functions & Views
