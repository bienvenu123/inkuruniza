const express = require("express");
const c = require("../controllers/admissionController");

const router = express.Router();
router.post("/wards", c.createWard);
router.get("/wards", c.listWards);
router.patch("/wards/:wardId", c.patchWard);
router.post("/admissions", c.createAdmission);
router.get("/admissions/:admissionId", c.getAdmission);
router.patch("/admissions/:admissionId", c.patchAdmission);
router.post("/admissions/:admissionId/approve", c.approveAdmission);
router.post("/admissions/:admissionId/discharge", c.dischargeAdmission);

module.exports = router;
