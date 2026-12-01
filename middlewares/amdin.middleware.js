import { Users } from "../models/users.model.js"

export async function authinticateAdmin(req,res, next){
    
    //Not possible case
    //the req won't reach here if user isn't made

    // if (!req.user){
    //     return res.status(404).json({message: 'unathorized'})
    // }
    
    const user = await Users.findByPk(req.user.id)

    if(!user.isAdmin){
        return res.status(403).json({message: 'forbidden'})
    }
    
    next()
}