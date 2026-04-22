const servicesModel = require("../models/servicesModel");
const doctorServicesModel = require("../models/doctorServicesModel");

function createService(req, res) { return res.status(201).json({ data: servicesModel.createService(req.body) }); }
function listServices(_req, res) { return res.json({ data: servicesModel.listServices() }); }
function getService(req, res) {
  const row = servicesModel.getServiceById(req.params.serviceId);
  if (!row) return res.status(404).json({ error: { code: "NOT_FOUND", message: "service not found" } });
  return res.json({ data: row });
}
function patchService(req, res) {
  const row = servicesModel.updateService(req.params.serviceId, req.body);
  if (!row) return res.status(404).json({ error: { code: "NOT_FOUND", message: "service not found" } });
  return res.json({ data: row });
}
function assignDoctorService(req, res) {
  return res.status(201).json({ data: doctorServicesModel.assignDoctorService(req.params.doctorId, req.params.serviceId) });
}
function removeDoctorService(req, res) {
  const ok = doctorServicesModel.removeDoctorService(req.params.doctorId, req.params.serviceId);
  if (!ok) return res.status(404).json({ error: { code: "NOT_FOUND", message: "doctor-service assignment not found" } });
  return res.status(204).send();
}

module.exports = { createService, listServices, getService, patchService, assignDoctorService, removeDoctorService };
