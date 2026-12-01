import { Users } from "../models/users.model.js"
import bcrypt from 'bcrypt'

export async function createDefaultAdminf(){
    const admin = await Users.findOne({where:{isAdmin:true}})


    if(!admin){
    
    const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10)
    
    await Users.create({
        name: 'admin',
        email: process.env.ADMIN_EMAIL,
        password: hashedPassword,
        isAdmin: true
    })
    }
}