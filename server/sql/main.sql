-- CREATE DATABASE credentials_system;
-- USE credentials_system;
-- -- Users table
-- CREATE TABLE users (
--     id INT PRIMARY KEY AUTO_INCREMENT,
--     firstname VARCHAR(100) NOT NULL,
--     lastname VARCHAR(100) NOT NULL,
--     email VARCHAR(255) UNIQUE NOT NULL,
--     password VARCHAR(255) NOT NULL,
--     role ENUM('user') DEFAULT 'user',
--     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
--     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
-- );
-- -- Admins table
-- CREATE TABLE admins (
--     id INT PRIMARY KEY AUTO_INCREMENT,
--     firstname VARCHAR(100) NOT NULL,
--     lastname VARCHAR(100) NOT NULL,
--     email VARCHAR(255) UNIQUE NOT NULL,
--     password VARCHAR(255) NOT NULL,
--     role ENUM('admin') DEFAULT 'admin',
--     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
--     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
-- );
-- -- Submissions table
-- CREATE TABLE submissions (
--     id INT PRIMARY KEY AUTO_INCREMENT,
--     user_id INT NOT NULL,
--     name VARCHAR(200) NOT NULL,
--     phone VARCHAR(20) NOT NULL,
--     email VARCHAR(255) NOT NULL,
--     school_attended VARCHAR(255) NOT NULL,
--     image_base64 LONGTEXT NOT NULL,
--     credentials_pdf_path VARCHAR(500) NOT NULL,
--     status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
--     admin_comment TEXT,
--     reviewed_by INT,
--     reviewed_at TIMESTAMP NULL,
--     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
--     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
--     FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
--     FOREIGN KEY (reviewed_by) REFERENCES admins(id) ON DELETE SET NULL
-- );

-- -- Departments table
-- CREATE TABLE departments (
--     id INT PRIMARY KEY AUTO_INCREMENT,
--     name VARCHAR(100) UNIQUE NOT NULL
-- );

-- -- Associate users with a department
-- ALTER TABLE users ADD COLUMN department_id INT,
-- ADD FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE SET NULL;

-- -- Exams table (Created by admins, assigned to departments)
-- CREATE TABLE exams (
--     id INT PRIMARY KEY AUTO_INCREMENT,
--     title VARCHAR(255) NOT NULL,
--     description TEXT,
--     department_id INT NOT NULL,
--     created_by INT NOT NULL,
--     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
--     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
--     FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE CASCADE,
--     FOREIGN KEY (created_by) REFERENCES admins(id) ON DELETE CASCADE
-- ALTER TABLE exams ADD COLUMN duration_minutes INT NOT NULL DEFAULT 60,
-- ALTER TABLE exams ADD COLUMN is_activated BOOLEAN DEFAULT FALSE;

-- );
-- -- Add a status to exams to indicate if they are active or inactive

-- -- Questions table (Each question belongs to an exam)
-- CREATE TABLE questions (
--     id INT PRIMARY KEY AUTO_INCREMENT,
--     exam_id INT NOT NULL,
--     question_text TEXT NOT NULL,
--     option_a VARCHAR(255) NOT NULL,
--     option_b VARCHAR(255) NOT NULL,
--     option_c VARCHAR(255) NOT NULL,
--     option_d VARCHAR(255) NOT NULL,
--     correct_option ENUM('A', 'B', 'C', 'D') NOT NULL,
--     FOREIGN KEY (exam_id) REFERENCES exams(id) ON DELETE CASCADE
-- );

-- -- UserExamAttempts table (Tracks if a user has taken an exam)
-- CREATE TABLE exam_attempts (
--     id INT PRIMARY KEY AUTO_INCREMENT,
--     user_id INT NOT NULL,
--     exam_id INT NOT NULL,
--     score FLOAT DEFAULT 0,
--     started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
--     completed_at TIMESTAMP NULL,
--     FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
--     FOREIGN KEY (exam_id) REFERENCES exams(id) ON DELETE CASCADE
-- );

-- -- Answers submitted by user for each question
-- CREATE TABLE exam_answers (
--     id INT PRIMARY KEY AUTO_INCREMENT,
--     attempt_id INT NOT NULL,
--     question_id INT NOT NULL,
--     selected_option ENUM('A', 'B', 'C', 'D') NOT NULL,
--     is_correct BOOLEAN,
--     FOREIGN KEY (attempt_id) REFERENCES exam_attempts(id) ON DELETE CASCADE,
--     FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE
-- );




CREATE DATABASE IF NOT EXISTS credentials_system;
USE credentials_system;

-- Users table
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    firstname VARCHAR(100) NOT NULL,
    lastname VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('user') DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Admins table
CREATE TABLE admins (
    id INT PRIMARY KEY AUTO_INCREMENT,
    firstname VARCHAR(100) NOT NULL,
    lastname VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin') DEFAULT 'admin',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Departments table
CREATE TABLE departments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) UNIQUE NOT NULL
);

-- Add department_id to users after departments table is created
ALTER TABLE users
ADD COLUMN department_id INT,
ADD FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE SET NULL;

-- Submissions table
CREATE TABLE submissions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    name VARCHAR(200) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(255) NOT NULL,
    school_attended VARCHAR(255) NOT NULL,
    image_base64 LONGTEXT NOT NULL,
    credentials_pdf_path VARCHAR(500) NOT NULL,
    status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
    admin_comment TEXT,
    reviewed_by INT,
    reviewed_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (reviewed_by) REFERENCES admins(id) ON DELETE SET NULL
);

-- Exams table (Created by admins, assigned to departments)
CREATE TABLE exams (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    department_id INT NOT NULL,
    created_by INT NOT NULL,
    duration_minutes INT NOT NULL DEFAULT 60,
    is_activated BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE CASCADE,
    FOREIGN KEY (created_by) REFERENCES admins(id) ON DELETE CASCADE
);

-- Questions table (Each question belongs to an exam)
CREATE TABLE questions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    exam_id INT NOT NULL,
    question_text TEXT NOT NULL,
    option_a VARCHAR(255) NOT NULL,
    option_b VARCHAR(255) NOT NULL,
    option_c VARCHAR(255) NOT NULL,
    option_d VARCHAR(255) NOT NULL,
    correct_option ENUM('A', 'B', 'C', 'D') NOT NULL,
    FOREIGN KEY (exam_id) REFERENCES exams(id) ON DELETE CASCADE
);

-- Exam attempts table (Tracks if a user has taken an exam)
CREATE TABLE exam_attempts (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    exam_id INT NOT NULL,
    score FLOAT DEFAULT 0,
    started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (exam_id) REFERENCES exams(id) ON DELETE CASCADE
);

-- Answers submitted by users for each question
CREATE TABLE exam_answers (
    id INT PRIMARY KEY AUTO_INCREMENT,
    attempt_id INT NOT NULL,
    question_id INT NOT NULL,
    selected_option ENUM('A', 'B', 'C', 'D') NOT NULL,
    is_correct BOOLEAN,
    FOREIGN KEY (attempt_id) REFERENCES exam_attempts(id) ON DELETE CASCADE,
    FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE
);
