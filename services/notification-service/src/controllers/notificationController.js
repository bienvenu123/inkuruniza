const smsNotificationsModel = require("../models/smsNotificationsModel");
const bookingVerificationModel = require("../models/bookingVerificationModel");

function sendSms(req, res) { return res.status(201).json({ data: smsNotificationsModel.createSms(req.body) }); }
function getSms(req, res) {
  const row = smsNotificationsModel.getSmsById(req.params.notificationId);
  if (!row) return res.status(404).json({ error: { code: "NOT_FOUND", message: "notification not found" } });
  return res.json({ data: row });
}
function sendVerification(req, res) { return res.status(201).json({ data: bookingVerificationModel.createVerification(req.body) }); }
function confirmVerification(req, res) {
  const row = bookingVerificationModel.verifyCode(req.body.phone_number, req.body.verification_code);
  if (!row) return res.status(400).json({ error: { code: "INVALID_CODE", message: "invalid or already used verification code" } });
  return res.json({ data: row });
}

module.exports = { sendSms, getSms, sendVerification, confirmVerification };
