import { DataTypes } from "sequelize";
import sequelize from "../db/connect.js";

const City = sequelize.define('city',{
    name:{
        type: DataTypes.STRING,
        allowNull:false,
    },
    country:{
        type: DataTypes.STRING,
        allowNull: false,
    },
    country_id:{
        type: DataTypes.STRING,
        allowNull: false,
    }
},
{timestamps: false});

export default City;