const sms = [];
let smsSeq = 1;

function createSms(payload) {
  const row = { notification_id: smsSeq++, delivery_status: payload.delivery_status || "pending", sent_at: new Date().toISOString(), ...payload };
  sms.push(row);
  return row;
}

function getSmsById(id) {
  return sms.find((x) => x.notification_id === Number(id));
}

module.exports = { createSms, getSmsById };
