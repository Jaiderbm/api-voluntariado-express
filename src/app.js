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
app.get("/", (req, res) => {
  res.json({ message: "API 2 funcionando 🚀" });
});

// Conectar BD y levantar servidor
sequelize.sync()
  .then(() => {
    console.log("Base de datos sincronizada");

    const PORT = process.env.PORT || 3000;

    app.listen(PORT, () => {
      console.log("Servidor en puerto " + PORT);
    });
  })
  .catch((err) => {
    console.error("Error BD:", err);
  });
