const systemSettings = [];
let settingSeq = 1;

function listSettings() {
  return systemSettings;
}

function upsertSetting(settingKey, payload) {
  let row = systemSettings.find((x) => x.setting_key === settingKey);
  if (!row) {
    row = { setting_id: settingSeq++, setting_key: settingKey, ...payload, updated_at: new Date().toISOString() };
    systemSettings.push(row);
    return row;
  }
  Object.assign(row, payload, { updated_at: new Date().toISOString() });
  return row;
}

module.exports = { listSettings, upsertSetting };
