const express = require("express");

const app = express();
app.use(express.json());

const serviceTargets = {
  auth: process.env.AUTH_SERVICE_URL || "http://localhost:3001",
  patient: process.env.PATIENT_SERVICE_URL || "http://localhost:3002",
  appointment: process.env.APPOINTMENT_SERVICE_URL || "http://localhost:3003",
  schedule: process.env.SCHEDULE_SERVICE_URL || "http://localhost:3004",
  admission: process.env.ADMISSION_SERVICE_URL || "http://localhost:3005",
  clinical: process.env.CLINICAL_SERVICE_URL || "http://localhost:3006",
  payment: process.env.PAYMENT_SERVICE_URL || "http://localhost:3007",
  notification: process.env.NOTIFICATION_SERVICE_URL || "http://localhost:3008",
  catalog: process.env.CATALOG_SERVICE_URL || "http://localhost:3009",
  admin: process.env.ADMIN_SERVICE_URL || "http://localhost:3010"
};

const routeOwnership = [
  { service: "auth", prefixes: ["/auth", "/users", "/doctors", "/physiotherapists", "/receptionists"] },
  { service: "patient", prefixes: ["/patients"] },
  { service: "appointment", prefixes: ["/appointments"] },
  { service: "schedule", prefixes: ["/schedules", "/unavailability"] },
  { service: "admission", prefixes: ["/admissions", "/wards"] },
  { service: "clinical", prefixes: ["/consultations", "/physiotherapy-sessions"] },
  { service: "clinical", prefixes: ["/appointments/"] },
  { service: "payment", prefixes: ["/payments", "/insurance-providers"] },
  { service: "notification", prefixes: ["/notifications", "/verification"] },
  { service: "catalog", prefixes: ["/services"] },
  { service: "admin", prefixes: ["/activity-logs", "/system-settings"] }
];

function authMiddleware(req, _res, next) {
  if (req.path === "/health") return next();
  req.user = { id: 0, role: "system_admin" };
  return next();
}

app.use(authMiddleware);

app.get("/health", (_req, res) => {
  res.json({ data: { status: "ok", service: "api-gateway" } });
});

app.get("/routes", (_req, res) => {
  res.json({
    data: serviceTargets
  });
});

function resolveService(pathname) {
  if (pathname.startsWith("/doctors/")) {
    if (pathname.includes("/schedules") || pathname.includes("/unavailability")) return "schedule";
    if (pathname.includes("/services")) return "catalog";
  }
  for (const owner of routeOwnership) {
    if (owner.prefixes.some((prefix) => pathname.startsWith(prefix))) {
      return owner.service;
    }
  }
  return null;
}

app.use(async (req, res) => {
  const service = resolveService(req.path);
  if (!service) {
    return res.status(404).json({
      error: { code: "ROUTE_NOT_FOUND", message: `No gateway route mapping found for ${req.path}` }
    });
  }

  try {
    const upstreamUrl = `${serviceTargets[service]}${req.originalUrl}`;
    const headers = { ...req.headers };
    delete headers.host;
    delete headers["content-length"];

    const upstreamRes = await fetch(upstreamUrl, {
      method: req.method,
      headers,
      body: ["GET", "HEAD"].includes(req.method) ? undefined : JSON.stringify(req.body)
    });

    const contentType = upstreamRes.headers.get("content-type") || "";
    const responseBody = contentType.includes("application/json")
      ? await upstreamRes.json()
      : await upstreamRes.text();

    if (contentType.includes("application/json")) {
      return res.status(upstreamRes.status).json(responseBody);
    }
    return res.status(upstreamRes.status).send(responseBody);
  } catch (error) {
    return res.status(502).json({
      error: {
        code: "UPSTREAM_UNAVAILABLE",
        message: `Gateway failed to reach ${service} service`,
        details: error.message
      }
    });
  }
});

module.exports = app;
