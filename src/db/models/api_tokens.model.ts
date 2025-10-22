import { sequelize } from "../mysql";
const { DataTypes } = require("sequelize");

const ApiToken = sequelize.define(
  "api_tokens",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    accessToken: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    freezeTableName: true,
    timestamps: true,
  }
);

export default ApiToken;
