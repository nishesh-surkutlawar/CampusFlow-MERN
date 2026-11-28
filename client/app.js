async function loadDashboard() {
  const statusEl = document.getElementById("api-status");
  try {
    const res = await fetch("/api/dashboard");
    const data = await res.json();
    statusEl.textContent = "API Connected";

    document.getElementById("stats-grid").innerHTML = `
      <div class="stat-box"><div class="stat-value">${data.summary.totalProjects}</div><div>Total Projects</div></div>
      <div class="stat-box"><div class="stat-value">${data.summary.completedProjects}</div><div>Completed</div></div>
      <div class="stat-box"><div class="stat-value">${data.summary.totalSkills}</div><div>Core Skills</div></div>
    `;

    document.getElementById("skills-list").innerHTML = data.skills
      .map(
        (s) => `
        <div class="item">
          <div style="display:flex;justify-content:space-between;">
            <strong>${s.name}</strong><span>${s.proficiency}%</span>
          </div>
          <small style="color:#94a3b8">${s.category}</small>
          <div class="bar"><div class="bar-fill" style="width:${s.proficiency}%"></div></div>
        </div>`
      )
      .join("");

    document.getElementById("projects-list").innerHTML = data.projects
      .map(
        (p) => `
        <div class="item">
          <div style="display:flex;justify-content:space-between;">
            <strong>${p.title}</strong><span>${p.status}</span>
          </div>
          <small style="color:#94a3b8">${p.stack} · Priority: ${p.priority}</small>
        </div>`
      )
      .join("");
  } catch {
    statusEl.textContent = "Offline Mode";
  }
}

document.getElementById("project-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = document.getElementById("title").value;
  const stack = document.getElementById("stack").value;
  const priority = document.getElementById("priority").value;

  await fetch("/api/projects", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, stack, priority }),
  });

  e.target.reset();
  loadDashboard();
});

loadDashboard();
