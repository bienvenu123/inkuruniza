const express = require("express");
const patientRoutes = require("./routes/patientRoutes");
const { pool } = require("./config/db");

const app = express();

app.use(express.json());
app.use(patientRoutes);

app.get("/health", (_req, res) => {
  res.json({ data: { status: "ok", service: "patient-service" } });
});

app.get("/health/db", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ data: { status: "ok", db: "connected", service: "patient-service" } });
  } catch (error) {
    res.status(503).json({
      error: { code: "DB_UNAVAILABLE", message: "Database connection failed", details: error.message }
    });
  }
});

module.exports = app;
