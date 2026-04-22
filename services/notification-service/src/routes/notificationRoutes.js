const express = require("express");
const c = require("../controllers/notificationController");
const router = express.Router();

router.post("/notifications/sms", c.sendSms);
router.get("/notifications/sms/:notificationId", c.getSms);
router.post("/verification/send", c.sendVerification);
router.post("/verification/confirm", c.confirmVerification);

module.exports = router;
