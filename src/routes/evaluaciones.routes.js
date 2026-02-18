const express = require("express");
const router = express.Router();

const controller = require("../controllers/evaluaciones.controller");

router.post("/", controller.create);

module.exports = router;
