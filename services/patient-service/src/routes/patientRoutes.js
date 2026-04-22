const express = require("express");
const controller = require("../controllers/patientController");

const router = express.Router();

router.post("/patients", controller.createPatient);
router.get("/patients", controller.listPatients);
router.get("/patients/:patientId", controller.getPatientById);
router.get("/patients/by-number/:patientNumber", controller.getPatientByNumber);
router.patch("/patients/:patientId", controller.patchPatient);

router.get("/patients/:patientId/insurance", controller.listPatientInsurance);
router.post("/patients/:patientId/insurance", controller.addPatientInsurance);
router.patch("/patients/:patientId/insurance/:patientInsuranceId", controller.patchPatientInsurance);

module.exports = router;
