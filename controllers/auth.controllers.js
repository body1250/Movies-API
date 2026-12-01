import bcrypt from 'bcrypt'
import { Users } from '../models/index.js'
import { generateToken } from '../utils/helpers.js'

export async function register(req,res){
        //find the user if write an existing email
        const userEmail = await Users.findOne({where: {email: req.body.email}})
        const userName = await Users.findOne({where: {name: req.body.name}})
        
        //send a message that the email is used
        if (userEmail){
            res.status(400).json({message: "the email is already used"})
            //to end the function
            return
        }
        
        //send a message that the name is already used
        if (userName){
            res.status(400).json({message: "the name is already used"})
            //to end the function
            return
        }
        
        //to incrypt the password
        const hassedpassword = await bcrypt.hash(req.body.password, 10)
        
    const newuser = await Users.create({
        name: req.body.name,
        email: req.body.email ,
        password: hassedpassword 
    })
    
    const token = generateToken(newuser.id)
    
    //The rest code
    res.status(201).json({
        token,
        user: {
            id: newuser.id,
            name: newuser.name
        }
    })
    
}

export async function login(req,res) {
    const user = await Users.findOne({where:{email: req.body.email}})
    if (!user){
        return res.status(401).json({message: "email or password are invalid"})
    }

    const isPasswordValid = await bcrypt.compare(req.body.password, user.password)
    if (!isPasswordValid){
        return res.status(401).json({message: "email or password are invalid"})
    }

    const token = generateToken(user.id)

    res.status(200).json({user:{
        id: user.id,
        name: user.name,
        email: user.email,
        token: token
    }})

}

export async function getCurrentUser(req,res){
    const user = await Users.findByPk(req.user.id)

    // if the user deleted and the token exist !
    if(!user){
        return res.status(404).json({message: 'user not found'})
    }

    res.status(200).json({
        id: user.id,
        name: user.name,
        email: user.email
    })
}