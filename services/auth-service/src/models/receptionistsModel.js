const receptionists = [];
let receptionistIdSeq = 1;

function createReceptionist(payload) {
  const row = {
    receptionist_id: receptionistIdSeq++,
    user_id: payload.user_id,
    first_name: payload.first_name,
    last_name: payload.last_name,
    hire_date: payload.hire_date || null
  };
  receptionists.push(row);
  return row;
}

module.exports = { createReceptionist };
