import { sequelize } from "../mysql";
import { DataTypes } from "sequelize";

const Movie = sequelize.define(
  "movie",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    original_title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    original_language: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    overview: {
      type: DataTypes.TEXT("medium"),
      allowNull: false,
    },
    adult: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
    },
    video: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
    },
    release_date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    vote_average: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    vote_count: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    freezeTableName: true,
    timestamps: true,
  }
);

export default Movie;
