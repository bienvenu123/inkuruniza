const patientInsurance = [];
let patientInsuranceIdSeq = 1;

function addInsurance(patientId, payload) {
  const row = {
    patient_insurance_id: patientInsuranceIdSeq++,
    patient_id: Number(patientId),
    insurance_id: payload.insurance_id,
    policy_number: payload.policy_number,
    policy_holder_name: payload.policy_holder_name,
    relationship_to_patient: payload.relationship_to_patient,
    valid_from: payload.valid_from,
    valid_until: payload.valid_until,
    is_primary: payload.is_primary ?? false,
    is_active: payload.is_active ?? true
  };
  patientInsurance.push(row);
  return row;
}

function listInsuranceByPatient(patientId) {
  return patientInsurance.filter((i) => i.patient_id === Number(patientId));
}

function updateInsurance(patientInsuranceId, patch) {
  const row = patientInsurance.find((i) => i.patient_insurance_id === Number(patientInsuranceId));
  if (!row) return null;
  Object.assign(row, patch);
  return row;
}

module.exports = { addInsurance, listInsuranceByPatient, updateInsurance };
