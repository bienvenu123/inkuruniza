const services = [];
let serviceSeq = 1;

function createService(payload) {
  const row = { service_id: serviceSeq++, is_active: payload.is_active ?? true, created_at: new Date().toISOString(), ...payload };
  services.push(row);
  return row;
}

function listServices() {
  return services;
}

function getServiceById(id) {
  return services.find((x) => x.service_id === Number(id));
}

function updateService(id, patch) {
  const row = getServiceById(id);
  if (!row) return null;
  Object.assign(row, patch);
  return row;
}

module.exports = { createService, listServices, getServiceById, updateService };
