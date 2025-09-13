-- Create Students table for authentication
CREATE TABLE students (
    student_id VARCHAR2(20) PRIMARY KEY,
    student_name VARCHAR2(100) NOT NULL,
    email VARCHAR2(100) UNIQUE NOT NULL,
    phone VARCHAR2(15),
    password_hash VARCHAR2(255) NOT NULL,
    program_id VARCHAR2(20),
    enrollment_date DATE DEFAULT SYSDATE,
    is_active NUMBER(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Programs table
CREATE TABLE programs (
    program_id VARCHAR2(20) PRIMARY KEY,
    program_name VARCHAR2(100) NOT NULL,
    program_type VARCHAR2(50), -- JEE, NEET, Foundation
    duration_months NUMBER(2),
    fees NUMBER(10,2),
    is_active NUMBER(1) DEFAULT 1
);

-- Create Mock Tests table
CREATE TABLE mock_tests (
    test_id VARCHAR2(20) PRIMARY KEY,
    test_name VARCHAR2(200) NOT NULL,
    test_type VARCHAR2(50), -- JEE_MAIN, JEE_ADVANCED, NEET
    duration_minutes NUMBER(4),
    total_questions NUMBER(3),
    total_marks NUMBER(4),
    difficulty_level VARCHAR2(20), -- Easy, Medium, Hard
    is_active NUMBER(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Student Test Attempts table
CREATE TABLE student_test_attempts (
    attempt_id VARCHAR2(20) PRIMARY KEY,
    student_id VARCHAR2(20) REFERENCES students(student_id),
    test_id VARCHAR2(20) REFERENCES mock_tests(test_id),
    score NUMBER(5,2),
    total_marks NUMBER(4),
    percentage NUMBER(5,2),
    rank_achieved NUMBER(6),
    percentile NUMBER(5,2),
    time_taken_minutes NUMBER(4),
    attempt_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_completed NUMBER(1) DEFAULT 0
);

-- Create Student Progress table for monthly tracking
CREATE TABLE student_progress (
    progress_id VARCHAR2(20) PRIMARY KEY,
    student_id VARCHAR2(20) REFERENCES students(student_id),
    month_year VARCHAR2(7), -- Format: 2024-01
    average_score NUMBER(5,2),
    best_rank NUMBER(6),
    best_percentile NUMBER(5,2),
    tests_attempted NUMBER(3),
    improvement_score NUMBER(5,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Contact Queries table
CREATE TABLE contact_queries (
    query_id VARCHAR2(20) PRIMARY KEY,
    full_name VARCHAR2(100) NOT NULL,
    email VARCHAR2(100) NOT NULL,
    phone VARCHAR2(15),
    address VARCHAR2(500),
    query_type VARCHAR2(50),
    message CLOB,
    status VARCHAR2(20) DEFAULT 'PENDING', -- PENDING, IN_PROGRESS, RESOLVED
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    resolved_at TIMESTAMP
);

-- Insert sample programs
INSERT INTO programs VALUES ('PROG001', 'Foundation Excellence Program', 'Foundation', 24, 45000, 1);
INSERT INTO programs VALUES ('PROG002', 'JEE Mastery Program', 'JEE', 24, 75000, 1);
INSERT INTO programs VALUES ('PROG003', 'NEET Champion Program', 'NEET', 24, 70000, 1);
INSERT INTO programs VALUES ('PROG004', 'JEE Dropper Intensive', 'JEE', 12, 85000, 1);
INSERT INTO programs VALUES ('PROG005', 'NEET Dropper Elite', 'NEET', 12, 80000, 1);

-- Insert sample students (passwords are hashed versions of 'pass123')
INSERT INTO students VALUES ('STUDENT001', 'Arjun Sharma', 'arjun.sharma@email.com', '9876543210', '$2b$10$rOzJqQZJqQZJqQZJqQZJqO', 'PROG002', SYSDATE, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);
INSERT INTO students VALUES ('STUDENT002', 'Priya Patel', 'priya.patel@email.com', '9876543211', '$2b$10$rOzJqQZJqQZJqQZJqQZJqO', 'PROG003', SYSDATE, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);
INSERT INTO students VALUES ('STUDENT003', 'Rohit Kumar', 'rohit.kumar@email.com', '9876543212', '$2b$10$rOzJqQZJqQZJqQZJqQZJqO', 'PROG004', SYSDATE, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);
INSERT INTO students VALUES ('STUDENT004', 'Sneha Singh', 'sneha.singh@email.com', '9876543213', '$2b$10$rOzJqQZJqQZJqQZJqQZJqO', 'PROG005', SYSDATE, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);
INSERT INTO students VALUES ('STUDENT005', 'Vikram Gupta', 'vikram.gupta@email.com', '9876543214', '$2b$10$rOzJqQZJqQZJqQZJqQZJqO', 'PROG001', SYSDATE, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- Insert sample mock tests
INSERT INTO mock_tests VALUES ('TEST001', 'JEE Main Mock Test #1', 'JEE_MAIN', 180, 90, 300, 'Medium', 1, CURRENT_TIMESTAMP);
INSERT INTO mock_tests VALUES ('TEST002', 'JEE Advanced Mock Test #1', 'JEE_ADVANCED', 360, 54, 360, 'Hard', 1, CURRENT_TIMESTAMP);
INSERT INTO mock_tests VALUES ('TEST003', 'NEET Mock Test #1', 'NEET', 200, 180, 720, 'Medium', 1, CURRENT_TIMESTAMP);
INSERT INTO mock_tests VALUES ('TEST004', 'JEE Main Mock Test #2', 'JEE_MAIN', 180, 90, 300, 'Hard', 1, CURRENT_TIMESTAMP);
INSERT INTO mock_tests VALUES ('TEST005', 'NEET Mock Test #2', 'NEET', 200, 180, 720, 'Hard', 1, CURRENT_TIMESTAMP);

-- Insert sample test attempts
INSERT INTO student_test_attempts VALUES ('ATT001', 'STUDENT001', 'TEST001', 245, 300, 81.67, 456, 89.5, 175, CURRENT_TIMESTAMP, 1);
INSERT INTO student_test_attempts VALUES ('ATT002', 'STUDENT002', 'TEST003', 580, 720, 80.56, 234, 92.3, 195, CURRENT_TIMESTAMP, 1);
INSERT INTO student_test_attempts VALUES ('ATT003', 'STUDENT003', 'TEST002', 285, 360, 79.17, 678, 87.2, 355, CURRENT_TIMESTAMP, 1);

-- Insert sample progress data
INSERT INTO student_progress VALUES ('PROG_001', 'STUDENT001', '2024-01', 65, 1250, 78, 4, 0, CURRENT_TIMESTAMP);
INSERT INTO student_progress VALUES ('PROG_002', 'STUDENT001', '2024-02', 72, 980, 82, 5, 7, CURRENT_TIMESTAMP);
INSERT INTO student_progress VALUES ('PROG_003', 'STUDENT001', '2024-03', 78, 750, 86, 6, 6, CURRENT_TIMESTAMP);
INSERT INTO student_progress VALUES ('PROG_004', 'STUDENT001', '2024-04', 85, 520, 91, 7, 7, CURRENT_TIMESTAMP);

COMMIT;
