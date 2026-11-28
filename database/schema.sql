-- CampusFlow-MERN Normalized Relational Schema (PostgreSQL / MySQL / SQLite compatible)

CREATE TABLE IF NOT EXISTS students (
    student_id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(160) NOT NULL UNIQUE,
    program VARCHAR(80) NOT NULL DEFAULT 'BCA 3rd Year',
    campus VARCHAR(120) NOT NULL DEFAULT 'MIT ACSC, Alandi, Pune',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS skills (
    skill_id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id INTEGER NOT NULL,
    skill_name VARCHAR(80) NOT NULL,
    category VARCHAR(60) NOT NULL,
    proficiency_pct INTEGER NOT NULL CHECK (proficiency_pct BETWEEN 0 AND 100),
    FOREIGN KEY (student_id) REFERENCES students(student_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS projects (
    project_id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id INTEGER NOT NULL,
    title VARCHAR(140) NOT NULL,
    stack VARCHAR(160) NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'In Progress',
    priority VARCHAR(20) NOT NULL DEFAULT 'Medium',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(student_id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_projects_status ON projects(status);
CREATE INDEX IF NOT EXISTS idx_skills_category ON skills(category);
