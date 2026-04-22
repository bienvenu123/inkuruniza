const express = require("express");
const c = require("../controllers/clinicalController");

const router = express.Router();
router.post("/consultations", c.createConsultation);
router.get("/consultations/:noteId", c.getConsultation);
router.get("/appointments/:appointmentId/consultations", c.listConsultationByAppointment);
router.post("/physiotherapy-sessions", c.createPhysioSession);
router.get("/physiotherapy-sessions/:sessionId", c.getPhysioSession);
router.patch("/physiotherapy-sessions/:sessionId", c.patchPhysioSession);

module.exports = router;
