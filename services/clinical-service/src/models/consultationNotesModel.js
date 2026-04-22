const consultationNotes = [];
let noteSeq = 1;

function createConsultation(payload) {
  const row = { note_id: noteSeq++, ...payload, created_at: new Date().toISOString() };
  consultationNotes.push(row);
  return row;
}

function getConsultationById(id) {
  return consultationNotes.find((x) => x.note_id === Number(id));
}

function listConsultationByAppointment(appointmentId) {
  return consultationNotes.filter((x) => x.appointment_id === Number(appointmentId));
}

module.exports = { createConsultation, getConsultationById, listConsultationByAppointment };
