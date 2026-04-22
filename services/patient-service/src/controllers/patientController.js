const patientsModel = require("../models/patientsModel");
const patientInsuranceModel = require("../models/patientInsuranceModel");

function createPatient(req, res) {
  const { patient_number, first_name, last_name, date_of_birth, gender } = req.body;
  if (!patient_number || !first_name || !last_name || !date_of_birth || !gender) {
    return res.status(400).json({
      error: { code: "VALIDATION_ERROR", message: "patient_number, first_name, last_name, date_of_birth and gender are required" }
    });
  }

  if (patientsModel.getPatientByNumber(patient_number)) {
    return res.status(409).json({ error: { code: "PATIENT_EXISTS", message: "patient_number already exists" } });
  }

  const patient = patientsModel.createPatient(req.body);
  return res.status(201).json({ data: patient });
}

function getPatientById(req, res) {
  const patient = patientsModel.getPatientById(req.params.patientId);
  if (!patient) {
    return res.status(404).json({ error: { code: "NOT_FOUND", message: "patient not found" } });
  }
  return res.json({ data: patient });
}

function getPatientByNumber(req, res) {
  const patient = patientsModel.getPatientByNumber(req.params.patientNumber);
  if (!patient) {
    return res.status(404).json({ error: { code: "NOT_FOUND", message: "patient not found" } });
  }
  return res.json({ data: patient });
}

function listPatients(req, res) {
  return res.json({ data: patientsModel.listPatients() });
}

function patchPatient(req, res) {
  const patient = patientsModel.updatePatient(req.params.patientId, req.body);
  if (!patient) {
    return res.status(404).json({ error: { code: "NOT_FOUND", message: "patient not found" } });
  }
  return res.json({ data: patient });
}

function addPatientInsurance(req, res) {
  const patient = patientsModel.getPatientById(req.params.patientId);
  if (!patient) {
    return res.status(404).json({ error: { code: "NOT_FOUND", message: "patient not found" } });
  }
  const insurance = patientInsuranceModel.addInsurance(req.params.patientId, req.body);
  return res.status(201).json({ data: insurance });
}

function listPatientInsurance(req, res) {
  return res.json({ data: patientInsuranceModel.listInsuranceByPatient(req.params.patientId) });
}

function patchPatientInsurance(req, res) {
  const insurance = patientInsuranceModel.updateInsurance(req.params.patientInsuranceId, req.body);
  if (!insurance) {
    return res.status(404).json({ error: { code: "NOT_FOUND", message: "insurance policy not found" } });
  }
  return res.json({ data: insurance });
}

module.exports = {
  createPatient,
  getPatientById,
  getPatientByNumber,
  listPatients,
  patchPatient,
  addPatientInsurance,
  listPatientInsurance,
  patchPatientInsurance
};
