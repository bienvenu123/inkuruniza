const express = require("express");
const c = require("../controllers/appointmentController");

const router = express.Router();

router.post("/appointments", c.createAppointment);
router.get("/appointments", c.listAppointments);
router.get("/appointments/:appointmentId", c.getAppointment);
router.patch("/appointments/:appointmentId", c.patchAppointment);
router.post("/appointments/:appointmentId/approve", c.approveAppointment);
router.post("/appointments/:appointmentId/reject", c.rejectAppointment);
router.post("/appointments/:appointmentId/cancel", c.cancelAppointment);
router.post("/appointments/:appointmentId/documents", c.addDocument);
router.post("/appointments/:appointmentId/follow-up", c.createFollowUp);

module.exports = router;
