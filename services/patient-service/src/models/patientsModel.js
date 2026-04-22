const patients = [];
let patientIdSeq = 1;

function createPatient(payload) {
  const row = {
    patient_id: patientIdSeq++,
    patient_number: payload.patient_number,
    first_name: payload.first_name,
    last_name: payload.last_name,
    date_of_birth: payload.date_of_birth,
    gender: payload.gender,
    phone_number: payload.phone_number || null,
    email: payload.email || null,
    address: payload.address || null,
    emergency_contact_name: payload.emergency_contact_name || null,
    emergency_contact_phone: payload.emergency_contact_phone || null,
    blood_group: payload.blood_group || null,
    allergies: payload.allergies || null,
    medical_history: payload.medical_history || null,
    registration_date: new Date().toISOString(),
    registered_by: payload.registered_by || null
  };
  patients.push(row);
  return row;
}

function getPatientById(patientId) {
  return patients.find((p) => p.patient_id === Number(patientId));
}

function getPatientByNumber(patientNumber) {
  return patients.find((p) => p.patient_number === patientNumber);
}

function listPatients() {
  return patients;
}

function updatePatient(patientId, patch) {
  const row = getPatientById(patientId);
  if (!row) return null;
  Object.assign(row, patch);
  return row;
}

module.exports = { createPatient, getPatientById, getPatientByNumber, listPatients, updatePatient };
