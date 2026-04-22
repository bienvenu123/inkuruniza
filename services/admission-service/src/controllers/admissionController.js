const wardsModel = require("../models/wardsModel");
const admissionsModel = require("../models/admissionsModel");

function createWard(req, res) { return res.status(201).json({ data: wardsModel.createWard(req.body) }); }
function listWards(_req, res) { return res.json({ data: wardsModel.listWards() }); }
function patchWard(req, res) {
  const row = wardsModel.updateWard(req.params.wardId, req.body);
  if (!row) return res.status(404).json({ error: { code: "NOT_FOUND", message: "ward not found" } });
  return res.json({ data: row });
}
function createAdmission(req, res) { return res.status(201).json({ data: admissionsModel.createAdmission(req.body) }); }
function getAdmission(req, res) {
  const row = admissionsModel.getAdmissionById(req.params.admissionId);
  if (!row) return res.status(404).json({ error: { code: "NOT_FOUND", message: "admission not found" } });
  return res.json({ data: row });
}
function patchAdmission(req, res) {
  const row = admissionsModel.updateAdmission(req.params.admissionId, req.body);
  if (!row) return res.status(404).json({ error: { code: "NOT_FOUND", message: "admission not found" } });
  return res.json({ data: row });
}
function approveAdmission(req, res) {
  const row = admissionsModel.updateAdmission(req.params.admissionId, { status: "approved", approved_at: new Date().toISOString(), approved_by: req.body.approved_by || null });
  if (!row) return res.status(404).json({ error: { code: "NOT_FOUND", message: "admission not found" } });
  return res.json({ data: row });
}
function dischargeAdmission(req, res) {
  const row = admissionsModel.updateAdmission(req.params.admissionId, { status: "discharged", actual_discharge_date: req.body.actual_discharge_date || null });
  if (!row) return res.status(404).json({ error: { code: "NOT_FOUND", message: "admission not found" } });
  return res.json({ data: row });
}

module.exports = { createWard, listWards, patchWard, createAdmission, getAdmission, patchAdmission, approveAdmission, dischargeAdmission };
