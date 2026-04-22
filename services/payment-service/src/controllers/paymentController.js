const insuranceProvidersModel = require("../models/insuranceProvidersModel");
const paymentsModel = require("../models/paymentsModel");

function createInsuranceProvider(req, res) { return res.status(201).json({ data: insuranceProvidersModel.createInsuranceProvider(req.body) }); }
function listInsuranceProviders(_req, res) { return res.json({ data: insuranceProvidersModel.listInsuranceProviders() }); }
function patchInsuranceProvider(req, res) {
  const row = insuranceProvidersModel.updateInsuranceProvider(req.params.insuranceId, req.body);
  if (!row) return res.status(404).json({ error: { code: "NOT_FOUND", message: "insurance provider not found" } });
  return res.json({ data: row });
}
function createPayment(req, res) { return res.status(201).json({ data: paymentsModel.createPayment(req.body) }); }
function getPayment(req, res) {
  const row = paymentsModel.getPaymentById(req.params.paymentId);
  if (!row) return res.status(404).json({ error: { code: "NOT_FOUND", message: "payment not found" } });
  return res.json({ data: row });
}
function listPayments(_req, res) { return res.json({ data: paymentsModel.listPayments() }); }
function submitClaim(req, res) {
  const row = paymentsModel.updatePayment(req.params.paymentId, { insurance_claim_status: "submitted", insurance_claim_date: req.body.insurance_claim_date || null });
  if (!row) return res.status(404).json({ error: { code: "NOT_FOUND", message: "payment not found" } });
  return res.json({ data: row });
}
function markCompleted(req, res) {
  const row = paymentsModel.updatePayment(req.params.paymentId, { payment_status: "completed", payment_date: new Date().toISOString() });
  if (!row) return res.status(404).json({ error: { code: "NOT_FOUND", message: "payment not found" } });
  return res.json({ data: row });
}
function refund(req, res) {
  const row = paymentsModel.updatePayment(req.params.paymentId, { payment_status: "refunded" });
  if (!row) return res.status(404).json({ error: { code: "NOT_FOUND", message: "payment not found" } });
  return res.json({ data: row });
}

module.exports = { createInsuranceProvider, listInsuranceProviders, patchInsuranceProvider, createPayment, getPayment, listPayments, submitClaim, markCompleted, refund };
