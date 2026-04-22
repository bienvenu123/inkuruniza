const schedules = [];
let scheduleSeq = 1;

function createSchedule(payload) {
  const row = { schedule_id: scheduleSeq++, ...payload, is_active: payload.is_active ?? true };
  schedules.push(row);
  return row;
}

function listSchedules(doctorId) {
  return schedules.filter((x) => x.doctor_id === Number(doctorId));
}

function updateSchedule(id, patch) {
  const row = schedules.find((x) => x.schedule_id === Number(id));
  if (!row) return null;
  Object.assign(row, patch);
  return row;
}

function deleteSchedule(id) {
  const idx = schedules.findIndex((x) => x.schedule_id === Number(id));
  if (idx < 0) return false;
  schedules.splice(idx, 1);
  return true;
}

module.exports = { createSchedule, listSchedules, updateSchedule, deleteSchedule };
