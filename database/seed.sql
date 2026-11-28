-- Seed Data for CampusFlow-MERN

INSERT INTO students (full_name, email, program, campus)
VALUES ('Nishesh Surkutlawar', '5456717@mitacsc.edu.in', 'BCA 3rd Year', 'MIT ACSC, Alandi, Pune');

INSERT INTO skills (student_id, skill_name, category, proficiency_pct) VALUES
(1, 'Python Programming', 'Backend & AI', 88),
(1, 'JavaScript (ES6+)', 'Web Development', 85),
(1, 'MERN Stack', 'Full-Stack', 80),
(1, 'SQL & DBMS', 'Database', 84),
(1, 'AI & Automation', 'Emerging Tech', 86),
(1, 'Computer Fundamentals & Hardware', 'Core CS', 90);

INSERT INTO projects (student_id, title, stack, status, priority) VALUES
(1, 'AutoMind-Py Workflow Suite', 'Python, SQLite, CLI, AI', 'Completed', 'High'),
(1, 'CampusFlow-MERN Hub', 'Node.js, Express, SQL, MongoDB, JS', 'In Progress', 'High'),
(1, 'Hardware Health Telemetry Monitor', 'Python, OS Internals', 'Completed', 'Medium');
