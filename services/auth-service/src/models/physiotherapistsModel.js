const physiotherapists = [];
let physiotherapistIdSeq = 1;

function createPhysiotherapist(payload) {
  const row = {
    physiotherapist_id: physiotherapistIdSeq++,
    user_id: payload.user_id,
    first_name: payload.first_name,
    last_name: payload.last_name,
    license_number: payload.license_number,
    qualification: payload.qualification || null,
    session_fee: payload.session_fee ?? 0,
    is_available: payload.is_available ?? true,
    hire_date: payload.hire_date || null
  };
  physiotherapists.push(row);
  return row;
}

module.exports = { createPhysiotherapist };
