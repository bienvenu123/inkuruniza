const express = require("express");
const controller = require("../controllers/authController");

const router = express.Router();

router.post("/auth/login", controller.login);
router.post("/users", controller.createUser);
router.get("/users", controller.listUsers);
router.get("/users/:userId", controller.getUserById);
router.patch("/users/:userId", controller.patchUser);

router.post("/doctors", controller.createDoctor);
router.post("/physiotherapists", controller.createPhysiotherapist);
router.post("/receptionists", controller.createReceptionist);

module.exports = router;
