import { hashPassword } from "../../utils/helper";
import { sequelize } from "../mysql";
const { DataTypes } = require("sequelize");

const User = sequelize.define(
  "user",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    username: {
      type: DataTypes.STRING,
      trim: true,
    },
    email: {
      type: DataTypes.STRING,
      trim: true,
      allowNull: false,
      unique: "user_email_unique",
    },
    password: {
      type: DataTypes.STRING,
      trim: true,
    },
    avatar: {
      type: DataTypes.STRING,
      trim: true,
    },
    isDeleted: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    isVerified: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    phone: {
      type: DataTypes.STRING,
      trim: true,
      unique: "user_phone_unique",
      allowNull: false,
    },
    code: {
      type: DataTypes.STRING,
      trim: true,
    },
    is_password_change_stage: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
  },
  {
    freezeTableName: true,
    timestamps: true,
  }
);

User.prototype.toJSON = function () {
  var values = Object.assign({}, this.get());

  delete values.password;
  delete values.code;
  return values;
};

User.beforeSave(async (user: any) => {
  if (user.password !== user._previousDataValues.password) {
    user.password = hashPassword(user.password);
  }
});

export default User;
