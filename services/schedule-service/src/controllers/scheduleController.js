const doctorSchedulesModel = require("../models/doctorSchedulesModel");
const doctorUnavailabilityModel = require("../models/doctorUnavailabilityModel");

function createSchedule(req, res) {
  return res.status(201).json({ data: doctorSchedulesModel.createSchedule({ ...req.body, doctor_id: Number(req.params.doctorId) }) });
}
function listSchedules(req, res) {
  return res.json({ data: doctorSchedulesModel.listSchedules(req.params.doctorId) });
}
function patchSchedule(req, res) {
  const row = doctorSchedulesModel.updateSchedule(req.params.scheduleId, req.body);
  if (!row) return res.status(404).json({ error: { code: "NOT_FOUND", message: "schedule not found" } });
  return res.json({ data: row });
}
function removeSchedule(req, res) {
  const ok = doctorSchedulesModel.deleteSchedule(req.params.scheduleId);
  if (!ok) return res.status(404).json({ error: { code: "NOT_FOUND", message: "schedule not found" } });
  return res.status(204).send();
}
function createUnavailability(req, res) {
  return res.status(201).json({ data: doctorUnavailabilityModel.createUnavailability({ ...req.body, doctor_id: Number(req.params.doctorId) }) });
}
function listUnavailability(req, res) {
  return res.json({ data: doctorUnavailabilityModel.listUnavailability(req.params.doctorId) });
}
function removeUnavailability(req, res) {
  const ok = doctorUnavailabilityModel.deleteUnavailability(req.params.unavailabilityId);
  if (!ok) return res.status(404).json({ error: { code: "NOT_FOUND", message: "unavailability not found" } });
  return res.status(204).send();
}

module.exports = { createSchedule, listSchedules, patchSchedule, removeSchedule, createUnavailability, listUnavailability, removeUnavailability };
