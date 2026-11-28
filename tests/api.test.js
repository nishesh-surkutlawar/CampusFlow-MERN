const test = require("node:test");
const assert = require("node:assert/strict");
const { createAppServer } = require("../server/server");

test("GET /api/health and /api/dashboard return expected payloads", async () => {
  const server = createAppServer();
  await new Promise((resolve) => server.listen(0, resolve));
  const { port } = server.address();

  try {
    const healthRes = await fetch(`http://127.0.0.1:${port}/api/health`);
    assert.equal(healthRes.status, 200);
    const health = await healthRes.json();
    assert.equal(health.status, "ok");

    const dashRes = await fetch(`http://127.0.0.1:${port}/api/dashboard`);
    assert.equal(dashRes.status, 200);
    const dash = await dashRes.json();
    assert.equal(dash.student, "Nishesh Surkutlawar");
    assert.ok(dash.skills.length >= 6);
  } finally {
    server.close();
  }
});
