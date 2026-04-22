const appointments = [];
let appointmentSeq = 1;

function createAppointment(payload) {
  const row = {
    appointment_id: appointmentSeq++,
    ...payload,
    status: payload.status || "pending",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };
  appointments.push(row);
  return row;
}

function getAppointmentById(id) {
  return appointments.find((x) => x.appointment_id === Number(id));
}

function listAppointments() {
  return appointments;
}

function updateAppointment(id, patch) {
  const row = getAppointmentById(id);
  if (!row) return null;
  Object.assign(row, patch, { updated_at: new Date().toISOString() });
  return row;
}

module.exports = { createAppointment, getAppointmentById, listAppointments, updateAppointment };
