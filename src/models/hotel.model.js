import { DataTypes } from "sequelize";
import sequelize from "../db/connect.js";
import City from "./city.model.js";

const Hotel = sequelize.define('hotel',{
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    description:{
        type: DataTypes.TEXT,
        allowNull: false,
    },
    price:{
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    address: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    lat:{
        type: DataTypes.DECIMAL,
        allowNull: false,
    },
    long:{
        type: DataTypes.DECIMAL,
        allowNull: false,
    }
},
{timestamps: false});

Hotel.belongsTo(City);
City.hasMany(Hotel);

export default Hotel;