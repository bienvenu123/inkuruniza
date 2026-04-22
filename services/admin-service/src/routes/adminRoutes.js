const express = require("express");
const c = require("../controllers/adminController");
const router = express.Router();

router.get("/activity-logs", c.listActivityLogs);
router.get("/activity-logs/:logId", c.getActivityLog);
router.get("/system-settings", c.listSystemSettings);
router.put("/system-settings/:settingKey", c.putSystemSetting);

module.exports = router;
