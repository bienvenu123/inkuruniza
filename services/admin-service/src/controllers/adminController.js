const activityLogsModel = require("../models/activityLogsModel");
const systemSettingsModel = require("../models/systemSettingsModel");

function listActivityLogs(_req, res) { return res.json({ data: activityLogsModel.listLogs() }); }
function getActivityLog(req, res) {
  const row = activityLogsModel.getLogById(req.params.logId);
  if (!row) return res.status(404).json({ error: { code: "NOT_FOUND", message: "log not found" } });
  return res.json({ data: row });
}
function listSystemSettings(_req, res) { return res.json({ data: systemSettingsModel.listSettings() }); }
function putSystemSetting(req, res) {
  return res.json({ data: systemSettingsModel.upsertSetting(req.params.settingKey, req.body) });
}

module.exports = { listActivityLogs, getActivityLog, listSystemSettings, putSystemSetting };
