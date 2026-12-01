import sequelize from "../utils/db.js";
import { DataTypes } from "sequelize";

const Movies = sequelize.define('movies',{
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    genre: {
        type: DataTypes.STRING,
        allowNull: false
    },
    releaseDate: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
})


Movies.associate = (models) => {
    Movies.hasMany(models.Comments,
        {
            foreignKey: "movieId",
            as: "comments" 
        });

    Movies.hasMany(models.Watchlist,
        {
            foreignKey: "movieId",
            as: "watchlist" 
        });
    
};

export {Movies}

