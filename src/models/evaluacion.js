const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Evaluacion = sequelize.define("evaluacion", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  participacion_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  calificacion: {
    type: DataTypes.INTEGER,
  },
  comentario: {
    type: DataTypes.TEXT,
  },
  estado: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
}, {
  timestamps: true,
  createdAt: "created_at",
  updatedAt: "updated_at",
});

module.exports = Evaluacion;
