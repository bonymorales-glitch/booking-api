import { DataTypes } from "sequelize";
import bcrypt from "bcrypt";
import sequelize from "../db/connect.js";

const User = sequelize.define(
  "user",
  {
    first_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    last_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    gender: {
      type: DataTypes.ENUM('male', 'female', 'other'),
      allowNull: false,
    }
  },
  {
    timestamps: false,
  }
);

User.beforeCreate(async (user) => {
  user.password = await bcrypt.hash(user.password, 10);
});


User.beforeUpdate(async (user) => {
  user.password = await bcrypt.hash(user.password, 10);
});

User.prototype.compare = async function (){
 return await  bcrypt.compare(password, this.password);
}


User.prototype.toJSON = function () {
  const values = { ...this.get() };
  delete values.password;
  return values;
};

export default User;
