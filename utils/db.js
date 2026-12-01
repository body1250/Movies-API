import { Sequelize } from "sequelize";

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: process.env.DB_FILE_NAME
})

export async function initDB(){
    try{
        await sequelize.sync()
        console.log('database works correctly')
    }catch(err){
        console.log('database is not working correctly')
    }
}

export default sequelize