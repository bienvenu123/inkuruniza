const admissions = [];
let admissionSeq = 1;

function createAdmission(payload) {
  const row = { admission_id: admissionSeq++, ...payload, status: payload.status || "pending" };
  admissions.push(row);
  return row;
}

function getAdmissionById(id) {
  return admissions.find((x) => x.admission_id === Number(id));
}

function updateAdmission(id, patch) {
  const row = getAdmissionById(id);
  if (!row) return null;
  Object.assign(row, patch);
  return row;
}

module.exports = { createAdmission, getAdmissionById, updateAdmission };
