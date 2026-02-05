import { DataTypes } from "sequelize";
import sequelize from "../db/connect.js";
import User from './user.model.js';
import Hotel from './hotel.model.js';

const Booking = sequelize.define(
  "booking",
  {
    cheking: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    chekout: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    }
  },
  {
    timestamps: false,
  }
);

Booking.belongsTo(User);
User.hasMany(Booking);

Booking.belongsTo(Hotel);
Hotel.hasMany(Booking);

export default Booking;