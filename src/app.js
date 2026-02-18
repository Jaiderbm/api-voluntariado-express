const express = require("express");
const cors = require("cors");
const sequelize = require("./config/database");

require("dotenv").config();

const app = express();

// Rutas
const participacionesRoutes = require("./routes/participaciones.routes");
const certificadosRoutes = require("./routes/certificados.routes");
const evaluacionesRoutes = require("./routes/evaluaciones.routes");

// Middlewares
app.use(cors());
app.use(express.json());

// Registrar rutas
app.use("/participaciones", participacionesRoutes);
app.use("/certificados", certificadosRoutes);
app.use("/evaluaciones", evaluacionesRoutes);

// Ruta prueba
app.get("/", async (req, res) => {
  try {
    await sequelize.authenticate(); // conecta bajo demanda
    res.json({ message: "API 2 funcionando 🚀" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error conectando a BD" });
  }
});

// SOLO local
if (process.env.NODE_ENV !== "production") {
  const PORT = process.env.PORT || 3000;

  sequelize.sync().then(() => {
    app.listen(PORT, () => {
      console.log("Servidor en puerto " + PORT);
    });
  });
}

module.exports = app;
