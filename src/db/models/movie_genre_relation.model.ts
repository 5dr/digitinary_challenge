import { sequelize } from "../mysql";
import { DataTypes } from "sequelize";

const MovieGenreRelation = sequelize.define(
  "movie_genre_relation",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
  },
  {
    freezeTableName: true,
    timestamps: true,
  }
);

export default MovieGenreRelation;
