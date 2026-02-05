import { DataTypes } from "sequelize";
import sequelize from "../db/connect.js";
import Hotel from './hotel.model.js';
import User from './user.model.js';

const Review = sequelize.define(
  "review",
  {
    rating: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    comment: {
      type: DataTypes.TEXT,
      allowNull: false,
    }
  },
  {
    timestamps: false,
  }
);

Review.belongsTo(User);
User.hasMany(Review);

Review.belongsTo(Hotel);
Hotel.hasMany(Review);

export default Review