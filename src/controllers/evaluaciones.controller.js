const Evaluacion = require("../models/evaluacion");




exports.create = async (req, res) => {
  try {
    const { participacion_id, calificacion, comentario } = req.body;

    if (!participacion_id) {
      return res.status(400).json({ error: "participacion_id requerido" });
    }

    const data = await Evaluacion.create({
      participacion_id,
      calificacion,
      comentario,
      estado: true,
    });

    res.status(201).json(data);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
