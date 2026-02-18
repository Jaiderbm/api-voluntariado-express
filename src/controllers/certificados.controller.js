const Certificado = require("../models/certificado");

exports.create = async (req, res) => {
  try {
    const { participacion_id } = req.body;

    if (!participacion_id) {
      return res.status(400).json({ error: "participacion_id requerido" });
    }

    const data = await Certificado.create({
      participacion_id,
      codigo: "CERT-" + Date.now(),
      fecha_emision: new Date(),
      estado: true,
    });

    res.status(201).json(data);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
