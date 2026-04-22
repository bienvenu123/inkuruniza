const verifications = [];
let verificationSeq = 1;

function createVerification(payload) {
  const row = {
    verification_id: verificationSeq++,
    ...payload,
    is_verified: false,
    verification_code: payload.verification_code || String(Math.floor(100000 + Math.random() * 900000)),
    expires_at: payload.expires_at || new Date(Date.now() + 5 * 60 * 1000).toISOString()
  };
  verifications.push(row);
  return row;
}

function verifyCode(phone, code) {
  const row = verifications.find((x) => x.phone_number === phone && x.verification_code === code && !x.is_verified);
  if (!row) return null;
  row.is_verified = true;
  row.verified_at = new Date().toISOString();
  return row;
}

module.exports = { createVerification, verifyCode };
