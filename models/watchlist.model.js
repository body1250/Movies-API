import { DataTypes } from 'sequelize'
import sequalize from '../utils/db.js'

const Watchlist = sequalize.define('watchlist',{
    movieId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
})

Watchlist.associate = (models) =>{
    Watchlist.belongsTo(models.Users, 
        {
            foreignKey:'userId',
            as:'user'
        }),
    Watchlist.belongsTo(models.Movies, 
        {
            foreignKey:'movieId',
            as:'movie'
        })
}

export {Watchlist}