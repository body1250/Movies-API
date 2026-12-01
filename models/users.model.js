import sequelize from "../utils/db.js";
import { DataTypes } from "sequelize";

const Users = sequelize.define('users',{
    name:{
        type: DataTypes.STRING,
        unique: true,
        allowNull: false
    },
    email:{
        type: DataTypes.STRING,
        unique: true,
        allowNull: false
    },
    password:{
        type: DataTypes.STRING,
        allowNull: false
    },
    isAdmin:{
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }

})

Users.associate = (models) => {
    Users.hasMany(models.Comments,
        {
            foreignKey: "userId",
            as: "comments" 
        });

    Users.hasMany(models.Watchlist,
        {
            foreignKey: "userId",
            as: "watchlist" 
        });
};

export {Users} 