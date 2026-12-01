import jwt from 'jsonwebtoken'

export function authenticatUser(req,res , next){
    const token = req.headers.authorization;
    if(!token) {
        return res.status(401).json({message:'unauthorized'})
    }

    jwt.verify(token, process.env.JWT_SECRET,(err,user)=>{
        if(err){
            return res.status(403).json({message: 'forbiden'})
        }

        req.user = user
        next()
    })
}