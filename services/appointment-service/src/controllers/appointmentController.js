const appointmentsModel = require("../models/appointmentsModel");
const appointmentDocumentsModel = require("../models/appointmentDocumentsModel");
const followUpsModel = require("../models/followUpsModel");

function createAppointment(req, res) {
  if (!req.body.patient_id || !req.body.appointment_date || !req.body.appointment_time) {
    return res.status(400).json({ error: { code: "VALIDATION_ERROR", message: "patient_id, appointment_date, appointment_time required" } });
  }
  return res.status(201).json({ data: appointmentsModel.createAppointment(req.body) });
}

function getAppointment(req, res) {
  const row = appointmentsModel.getAppointmentById(req.params.appointmentId);
  if (!row) return res.status(404).json({ error: { code: "NOT_FOUND", message: "appointment not found" } });
  return res.json({ data: row });
}

function listAppointments(_req, res) {
  return res.json({ data: appointmentsModel.listAppointments() });
}

function patchAppointment(req, res) {
  const row = appointmentsModel.updateAppointment(req.params.appointmentId, req.body);
  if (!row) return res.status(404).json({ error: { code: "NOT_FOUND", message: "appointment not found" } });
  return res.json({ data: row });
}

function approveAppointment(req, res) {
  const row = appointmentsModel.updateAppointment(req.params.appointmentId, { status: "approved", approved_at: new Date().toISOString(), approved_by: req.body.approved_by || null });
  if (!row) return res.status(404).json({ error: { code: "NOT_FOUND", message: "appointment not found" } });
  return res.json({ data: row });
}

function rejectAppointment(req, res) {
  const row = appointmentsModel.updateAppointment(req.params.appointmentId, { status: "rejected" });
  if (!row) return res.status(404).json({ error: { code: "NOT_FOUND", message: "appointment not found" } });
  return res.json({ data: row });
}

function cancelAppointment(req, res) {
  const row = appointmentsModel.updateAppointment(req.params.appointmentId, { status: "cancelled", cancelled_reason: req.body.cancelled_reason || null });
  if (!row) return res.status(404).json({ error: { code: "NOT_FOUND", message: "appointment not found" } });
  return res.json({ data: row });
}

function addDocument(req, res) {
  const row = appointmentDocumentsModel.addDocument({ ...req.body, appointment_id: Number(req.params.appointmentId) });
  return res.status(201).json({ data: row });
}

function createFollowUp(req, res) {
  const row = followUpsModel.createFollowUp({ original_appointment_id: Number(req.params.appointmentId), ...req.body });
  return res.status(201).json({ data: row });
}

module.exports = { createAppointment, getAppointment, listAppointments, patchAppointment, approveAppointment, rejectAppointment, cancelAppointment, addDocument, createFollowUp };
