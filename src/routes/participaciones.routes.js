const express = require("express");
const router = express.Router();

const controller = require("../controllers/participaciones.controller");

router.post("/", controller.create);
router.get("/", controller.getAll);
router.get("/inscripcion/:id", controller.getByInscripcion);

module.exports = router;
