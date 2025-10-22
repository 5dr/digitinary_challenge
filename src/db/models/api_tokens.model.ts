import { sequelize } from "../mysql";
import { DataTypes } from "sequelize";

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
