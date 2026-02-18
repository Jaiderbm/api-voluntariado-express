const Participacion = require("../models/participacion");


// Crear
exports.create = async (req, res) => {
  try {
    const data = await Participacion.create(req.body);
    res.status(201).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Listar
exports.getAll = async (req, res) => {
  try {
    const data = await Participacion.findAll();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Por inscripción
exports.getByInscripcion = async (req, res) => {
  try {
    const { id } = req.params;

    const data = await Participacion.findAll({
      where: { inscripcion_id: id },
    });

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
