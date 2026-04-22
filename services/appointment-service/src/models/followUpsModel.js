const followUps = [];
let followUpSeq = 1;

function createFollowUp(payload) {
  const row = { follow_up_id: followUpSeq++, ...payload, created_at: new Date().toISOString() };
  followUps.push(row);
  return row;
}

module.exports = { createFollowUp };
