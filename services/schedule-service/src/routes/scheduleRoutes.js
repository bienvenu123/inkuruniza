const express = require("express");
const c = require("../controllers/scheduleController");

const router = express.Router();
router.post("/doctors/:doctorId/schedules", c.createSchedule);
router.get("/doctors/:doctorId/schedules", c.listSchedules);
router.patch("/schedules/:scheduleId", c.patchSchedule);
router.delete("/schedules/:scheduleId", c.removeSchedule);
router.post("/doctors/:doctorId/unavailability", c.createUnavailability);
router.get("/doctors/:doctorId/unavailability", c.listUnavailability);
router.delete("/unavailability/:unavailabilityId", c.removeUnavailability);

module.exports = router;
