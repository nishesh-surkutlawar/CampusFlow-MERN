const http = require("http");
const fs = require("fs");
const path = require("path");
const { URL } = require("url");

const PORT = process.env.PORT || 4000;
const CLIENT_DIR = path.join(__dirname, "..", "client");

// In-memory store mirroring database/schema.sql & database/seed.sql
const state = {
  skills: [
    { id: 1, name: "Python Programming", category: "Backend & AI", proficiency: 88 },
    { id: 2, name: "JavaScript (ES6+)", category: "Web Development", proficiency: 85 },
    { id: 3, name: "MERN Stack", category: "Full-Stack", proficiency: 80 },
    { id: 4, name: "SQL & DBMS", category: "Database", proficiency: 84 },
    { id: 5, name: "AI & Automation", category: "Emerging Tech", proficiency: 86 },
    { id: 6, name: "Computer Fundamentals & Hardware", category: "Core CS", proficiency: 90 },
  ],
  projects: [
    {
      id: 1,
      title: "AutoMind-Py Workflow Suite",
      stack: "Python, SQLite, CLI",
      status: "Completed",
      priority: "High",
    },
    {
      id: 2,
      title: "CampusFlow-MERN Hub",
      stack: "Node.js, JavaScript, SQL, MongoDB",
      status: "In Progress",
      priority: "High",
    },
    {
      id: 3,
      title: "Hardware Telemetry Diagnostics",
      stack: "Python, OS Internals",
      status: "Completed",
      priority: "Medium",
    },
  ],
};

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,POST,PATCH,DELETE,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  });
  res.end(JSON.stringify(payload));
}

function serveStatic(res, filePath) {
  const ext = path.extname(filePath);
  const mime =
    ext === ".html"
      ? "text/html"
      : ext === ".css"
        ? "text/css"
        : ext === ".js"
          ? "application/javascript"
          : "application/octet-stream";

  fs.readFile(filePath, (err, content) => {
    if (err) {
      sendJson(res, 404, { error: "Not found" });
      return;
    }
    res.writeHead(200, { "Content-Type": mime });
    res.end(content);
  });
}

function createAppServer() {
  return http.createServer((req, res) => {
    const reqUrl = new URL(req.url, `http://localhost:${PORT}`);
    if (req.method === "OPTIONS") {
      sendJson(res, 204, {});
      return;
    }

    if (reqUrl.pathname === "/api/health" && req.method === "GET") {
      sendJson(res, 200, { status: "ok", service: "CampusFlow-MERN API" });
      return;
    }

    if (reqUrl.pathname === "/api/dashboard" && req.method === "GET") {
      const completed = state.projects.filter((p) => p.status === "Completed").length;
      sendJson(res, 200, {
        student: "Nishesh Surkutlawar",
        campus: "MIT ACSC, Alandi, Pune",
        skills: state.skills,
        projects: state.projects,
        summary: {
          totalProjects: state.projects.length,
          completedProjects: completed,
          totalSkills: state.skills.length,
        },
      });
      return;
    }

    if (reqUrl.pathname === "/api/projects" && req.method === "POST") {
      let body = "";
      req.on("data", (chunk) => {
        body += chunk;
      });
      req.on("end", () => {
        try {
          const parsed = JSON.parse(body || "{}");
          if (!parsed.title || !parsed.stack) {
            sendJson(res, 400, { error: "title and stack are required" });
            return;
          }
          const created = {
            id: state.projects.length ? Math.max(...state.projects.map((p) => p.id)) + 1 : 1,
            title: String(parsed.title).trim(),
            stack: String(parsed.stack).trim(),
            status: parsed.status || "In Progress",
            priority: parsed.priority || "Medium",
          };
          state.projects.push(created);
          sendJson(res, 201, created);
        } catch {
          sendJson(res, 400, { error: "Invalid JSON body" });
        }
      });
      return;
    }

    const safePath = reqUrl.pathname === "/" ? "index.html" : reqUrl.pathname.replace(/^\/+/, "");
    const targetFile = path.join(CLIENT_DIR, safePath);
    if (targetFile.startsWith(CLIENT_DIR)) {
      serveStatic(res, targetFile);
      return;
    }

    sendJson(res, 404, { error: "Route not found" });
  });
}

if (require.main === module) {
  createAppServer().listen(PORT, () => {
    console.log(`CampusFlow-MERN running on http://localhost:${PORT}`);
  });
}

module.exports = { createAppServer, state };
