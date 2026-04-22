const activityLogs = [];
let logSeq = 1;

function createLog(payload) {
  const row = { log_id: logSeq++, ...payload, created_at: new Date().toISOString() };
  activityLogs.push(row);
  return row;
}

function listLogs() {
  return activityLogs;
}

function getLogById(id) {
  return activityLogs.find((x) => x.log_id === Number(id));
}

module.exports = { createLog, listLogs, getLogById };
