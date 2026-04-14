import { createServer } from "node:http";
import { randomUUID } from "node:crypto";
import { URL } from "node:url";

const PORT = Number(process.env.PORT || 8787);
const HOST = process.env.HOST || "127.0.0.1";

/** @type {Map<string, any>} */
const scanJobs = new Map();

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  });
  res.end(JSON.stringify(payload));
}

function isValidDomain(input) {
  if (typeof input !== "string") return false;
  const value = input.trim().toLowerCase();
  if (!value || value.length > 253) return false;
  return /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i.test(
    value
  );
}

function buildMockResult(domain) {
  const score = 60 + Math.floor(Math.random() * 36);
  const grade = score >= 90 ? "A" : score >= 80 ? "B" : score >= 70 ? "C" : "F";
  const risk = score >= 90 ? "Low" : score >= 80 ? "Medium" : "High";

  return {
    domain,
    grade,
    score,
    riskLevel: risk,
    model: {
      name: "placeholder-analyzer",
      version: "mock-v1",
    },
    indicators: [
      {
        name: "HTTP Security Headers",
        status: score >= 80 ? "pass" : "warn",
        note: "Placeholder signal until model integration is ready.",
      },
      {
        name: "TLS Configuration",
        status: score >= 75 ? "pass" : "fail",
        note: "Example output structure for frontend and API contracts.",
      },
      {
        name: "URL Pattern Analysis",
        status: score >= 70 ? "pass" : "warn",
        note: "Uses mock scoring right now.",
      },
    ],
    recommendations: [
      {
        priority: "high",
        title: "Enable strict transport and browser hardening headers",
        owasp: "A05:2021 Security Misconfiguration",
      },
      {
        priority: "medium",
        title: "Review TLS ciphers and disable weak protocols",
        owasp: "A02:2021 Cryptographic Failures",
      },
    ],
  };
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 1024 * 50) {
        reject(new Error("Request body too large"));
      }
    });
    req.on("end", () => {
      if (!raw) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

function startMockScan(jobId, domain) {
  const startedAt = new Date().toISOString();
  const job = scanJobs.get(jobId);
  scanJobs.set(jobId, { ...job, status: "running", startedAt });

  setTimeout(() => {
    const finishedAt = new Date().toISOString();
    const result = buildMockResult(domain);
    const current = scanJobs.get(jobId);
    scanJobs.set(jobId, {
      ...current,
      status: "completed",
      finishedAt,
      result,
    });
  }, 3000);
}

const server = createServer(async (req, res) => {
  if (!req.url || !req.method) {
    sendJson(res, 400, { error: "Bad request" });
    return;
  }

  if (req.method === "OPTIONS") {
    sendJson(res, 204, {});
    return;
  }

  const parsedUrl = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const path = parsedUrl.pathname;

  if (req.method === "GET" && path === "/health") {
    sendJson(res, 200, {
      ok: true,
      service: "kcv-backend",
      modelStatus: "not_connected",
      timestamp: new Date().toISOString(),
    });
    return;
  }

  if (req.method === "POST" && path === "/api/v1/scans") {
    try {
      const body = await parseBody(req);
      const domain = String(body.domain || "").trim().toLowerCase();

      if (!isValidDomain(domain)) {
        sendJson(res, 400, {
          error: "Invalid domain format",
          hint: "Use a hostname like kementerian.go.id",
        });
        return;
      }

      const jobId = randomUUID();
      const createdAt = new Date().toISOString();
      scanJobs.set(jobId, {
        id: jobId,
        domain,
        status: "queued",
        createdAt,
      });

      startMockScan(jobId, domain);

      sendJson(res, 202, {
        id: jobId,
        domain,
        status: "queued",
        createdAt,
        pollUrl: `/api/v1/scans/${jobId}`,
      });
      return;
    } catch (error) {
      sendJson(res, 400, {
        error: "Invalid request payload",
        detail: error instanceof Error ? error.message : "Unknown error",
      });
      return;
    }
  }

  if (req.method === "GET" && path.startsWith("/api/v1/scans/")) {
    const id = path.replace("/api/v1/scans/", "");
    const job = scanJobs.get(id);
    if (!job) {
      sendJson(res, 404, { error: "Scan not found" });
      return;
    }
    sendJson(res, 200, job);
    return;
  }

  sendJson(res, 404, {
    error: "Route not found",
    routes: ["GET /health", "POST /api/v1/scans", "GET /api/v1/scans/:id"],
  });
});

server.listen(PORT, HOST, () => {
  console.log(`Backend listening on http://${HOST}:${PORT}`);
});
