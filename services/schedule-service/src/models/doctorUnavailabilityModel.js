const unavailability = [];
let unavailabilitySeq = 1;

function createUnavailability(payload) {
  const row = { unavailability_id: unavailabilitySeq++, ...payload };
  unavailability.push(row);
  return row;
}

function listUnavailability(doctorId) {
  return unavailability.filter((x) => x.doctor_id === Number(doctorId));
}

function deleteUnavailability(id) {
  const idx = unavailability.findIndex((x) => x.unavailability_id === Number(id));
  if (idx < 0) return false;
  unavailability.splice(idx, 1);
  return true;
}

module.exports = { createUnavailability, listUnavailability, deleteUnavailability };
