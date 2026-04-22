const express = require("express");
const c = require("../controllers/catalogController");
const router = express.Router();

router.post("/services", c.createService);
router.get("/services", c.listServices);
router.get("/services/:serviceId", c.getService);
router.patch("/services/:serviceId", c.patchService);
router.post("/doctors/:doctorId/services/:serviceId", c.assignDoctorService);
router.delete("/doctors/:doctorId/services/:serviceId", c.removeDoctorService);

module.exports = router;
