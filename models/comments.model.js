import { DataTypes } from "sequelize";
import sequelize from "../utils/db.js";

const Comments = sequelize.define('comments', {
    rating: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    text: {
        type: DataTypes.STRING,
        allowNull: false
    },
    replyOn: {
        type: DataTypes.INTEGER,
        defaultValue: null
    },
    userId: {
        type: DataTypes.STRING,
        allowNull: false
    },
    movieId: {
        type: DataTypes.STRING,
        allowNull: false
    }
})



Comments.associate = (models) => {
    Comments.belongsTo(models.Users,
        {
            foreignKey: "userId",
            as: "user" 
        });

    Comments.belongsTo(models.Movies,
        { 
        foreignKey: "movieId",
         as: 'movie' 
        });
};

export {Comments}; 
