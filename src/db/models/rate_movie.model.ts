import { DataTypes } from "sequelize";
import { sequelize } from "../mysql";

export const RateMovie = sequelize.define("rate_movie", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  rate: {
    type: DataTypes.FLOAT,
    allowNull: false,
    validate: {
      min: 0,
      max: 10,
    },
  },
});

export default RateMovie;
