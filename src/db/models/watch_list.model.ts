import { DataTypes } from "sequelize";
import { sequelize } from "../mysql";

export const WatchList = sequelize.define("watch_list", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
});

export default WatchList;
