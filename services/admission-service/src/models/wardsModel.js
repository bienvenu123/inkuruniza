const wards = [];
let wardSeq = 1;

function createWard(payload) {
  const row = { ward_id: wardSeq++, ...payload, is_active: payload.is_active ?? true };
  wards.push(row);
  return row;
}

function listWards() {
  return wards;
}

function updateWard(id, patch) {
  const row = wards.find((x) => x.ward_id === Number(id));
  if (!row) return null;
  Object.assign(row, patch);
  return row;
}

module.exports = { createWard, listWards, updateWard };
