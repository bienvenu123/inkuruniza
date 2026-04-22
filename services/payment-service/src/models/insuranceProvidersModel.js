const insuranceProviders = [];
let insuranceSeq = 1;

function createInsuranceProvider(payload) {
  const row = { insurance_id: insuranceSeq++, ...payload, is_active: payload.is_active ?? true, created_at: new Date().toISOString() };
  insuranceProviders.push(row);
  return row;
}

function listInsuranceProviders() {
  return insuranceProviders;
}

function updateInsuranceProvider(id, patch) {
  const row = insuranceProviders.find((x) => x.insurance_id === Number(id));
  if (!row) return null;
  Object.assign(row, patch);
  return row;
}

module.exports = { createInsuranceProvider, listInsuranceProviders, updateInsuranceProvider };
