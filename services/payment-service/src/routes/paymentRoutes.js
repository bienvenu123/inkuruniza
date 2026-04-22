const express = require("express");
const c = require("../controllers/paymentController");
const router = express.Router();

router.post("/insurance-providers", c.createInsuranceProvider);
router.get("/insurance-providers", c.listInsuranceProviders);
router.patch("/insurance-providers/:insuranceId", c.patchInsuranceProvider);
router.post("/payments", c.createPayment);
router.get("/payments", c.listPayments);
router.get("/payments/:paymentId", c.getPayment);
router.post("/payments/:paymentId/submit-claim", c.submitClaim);
router.post("/payments/:paymentId/mark-completed", c.markCompleted);
router.post("/payments/:paymentId/refund", c.refund);

module.exports = router;
