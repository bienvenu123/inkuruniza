const consultationNotesModel = require("../models/consultationNotesModel");
const physiotherapySessionsModel = require("../models/physiotherapySessionsModel");

function createConsultation(req, res) { return res.status(201).json({ data: consultationNotesModel.createConsultation(req.body) }); }
function getConsultation(req, res) {
  const row = consultationNotesModel.getConsultationById(req.params.noteId);
  if (!row) return res.status(404).json({ error: { code: "NOT_FOUND", message: "consultation note not found" } });
  return res.json({ data: row });
}
function listConsultationByAppointment(req, res) {
  return res.json({ data: consultationNotesModel.listConsultationByAppointment(req.params.appointmentId) });
}
function createPhysioSession(req, res) { return res.status(201).json({ data: physiotherapySessionsModel.createPhysioSession(req.body) }); }
function getPhysioSession(req, res) {
  const row = physiotherapySessionsModel.getPhysioSessionById(req.params.sessionId);
  if (!row) return res.status(404).json({ error: { code: "NOT_FOUND", message: "session not found" } });
  return res.json({ data: row });
}
function patchPhysioSession(req, res) {
  const row = physiotherapySessionsModel.updatePhysioSession(req.params.sessionId, req.body);
  if (!row) return res.status(404).json({ error: { code: "NOT_FOUND", message: "session not found" } });
  return res.json({ data: row });
}

module.exports = { createConsultation, getConsultation, listConsultationByAppointment, createPhysioSession, getPhysioSession, patchPhysioSession };
