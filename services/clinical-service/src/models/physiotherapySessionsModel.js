const physioSessions = [];
let sessionSeq = 1;

function createPhysioSession(payload) {
  const row = { session_id: sessionSeq++, status: payload.status || "scheduled", ...payload };
  physioSessions.push(row);
  return row;
}

function getPhysioSessionById(id) {
  return physioSessions.find((x) => x.session_id === Number(id));
}

function updatePhysioSession(id, patch) {
  const row = getPhysioSessionById(id);
  if (!row) return null;
  Object.assign(row, patch);
  return row;
}

module.exports = { createPhysioSession, getPhysioSessionById, updatePhysioSession };
