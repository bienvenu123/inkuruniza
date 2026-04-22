const payments = [];
let paymentSeq = 1;

function createPayment(payload) {
  const row = { payment_id: paymentSeq++, payment_status: payload.payment_status || "pending", insurance_claim_status: payload.insurance_claim_status || "not_applicable", ...payload };
  payments.push(row);
  return row;
}

function getPaymentById(id) {
  return payments.find((x) => x.payment_id === Number(id));
}

function listPayments() {
  return payments;
}

function updatePayment(id, patch) {
  const row = getPaymentById(id);
  if (!row) return null;
  Object.assign(row, patch);
  return row;
}

module.exports = { createPayment, getPaymentById, listPayments, updatePayment };
