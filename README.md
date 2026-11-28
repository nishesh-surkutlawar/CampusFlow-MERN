<div align="center">

<img src="./assets/logo.svg" alt="CampusFlow-MERN Logo" width="100%" />

<br/><br/>

![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-REST%20API-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-MERN%20Model-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![SQL](https://img.shields.io/badge/SQL-Normalized%20DBMS-4479A1?style=for-the-badge&logo=postgresql&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-10B981?style=for-the-badge)

</div>

---

## Overview

**CampusFlow-MERN** is a full-stack academic project, technical skill, and database management hub designed for students and early-career developers. It demonstrates **3-tier web architecture**, **RESTful API design**, **normalized relational SQL schema**, and **MERN/MongoDB data modeling** without bloated setup requirements.

---

## 3-Tier Architecture Diagram

```mermaid
flowchart LR
    Client["Client Layer\n(HTML5 / CSS3 / ES6+ / React-ready)"] -->|HTTP JSON| API["Application Layer\n(Node.js / Express REST API)"]
    API -->|Relational Queries| SQL[("SQL Database\nstudents · skills · projects")]
    API -->|Document Schema| Mongo[("MongoDB\nProject Collection")]
```

## Request Lifecycle Sequence Diagram

```mermaid
sequenceDiagram
    participant U as Browser UI
    participant S as Node REST Server
    participant D as Data Store (SQL / MERN)
    U->>S: GET /api/dashboard
    S->>D: Fetch skills & projects
    D-->>S: Normalized records
    S-->>U: 200 OK (JSON Summary)
    U->>S: POST /api/projects
    S->>D: Insert validated project
    D-->>S: Created record (ID)
    S-->>U: 201 Created
```

## Relational SQL ER Diagram

```mermaid
erDiagram
    STUDENTS ||--o{ SKILLS : has
    STUDENTS ||--o{ PROJECTS : builds
    STUDENTS {
        int student_id PK
        string full_name
        string email UK
        string program
        string campus
    }
    SKILLS {
        int skill_id PK
        int student_id FK
        string skill_name
        string category
        int proficiency_pct
    }
    PROJECTS {
        int project_id PK
        int student_id FK
        string title
        string stack
        string status
        string priority
    }
```

---

## Project Structure

```text
CampusFlow-MERN/
├── assets/
│   └── logo.svg
├── client/
│   ├── app.js
│   ├── index.html
│   └── styles.css
├── database/
│   ├── schema.sql
│   └── seed.sql
├── server/
│   ├── models/Project.js
│   └── server.js
├── tests/
│   └── api.test.js
├── .gitignore
├── LICENSE
├── package.json
└── README.md
```

---

## Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/nishesh-surkutlawar/CampusFlow-MERN.git
cd CampusFlow-MERN

# 2. Start the server
npm start
# Open http://localhost:4000

# 3. Run automated API tests
npm test
```

---

## Reference Links

- [MDN Web Docs — JavaScript & Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [Node.js Official Documentation](https://nodejs.org/docs/latest/api/)
- [MongoDB Manual & Mongoose Schemas](https://www.mongodb.com/docs/)
- [PostgreSQL SQL Reference](https://www.postgresql.org/docs/current/sql.html)

---

## Author

**Nishesh Surkutlawar** — 3rd Year BCA @ MIT ACSC, Alandi, Pune  
[LinkedIn](https://www.linkedin.com/in/nishesh-surkutlawar-5a2535384) · [GitHub](https://github.com/nishesh-surkutlawar)
