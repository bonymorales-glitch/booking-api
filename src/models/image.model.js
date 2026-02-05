import { DataTypes } from "sequelize";
import sequelize from "../db/connect.js";
import Hotel from './hotel.model.js';

const Image = sequelize.define('image',{
    url:{
        type: DataTypes.TEXT,
        allowNull: false,
    }
},
{timestamps: false});

Image.belongsTo(Hotel);
Hotel.hasMany(Image);

export default Image;
