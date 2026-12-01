import { Comments } from "../models/index.js"
export async function makeReply(req,res,next){
    
    const replyedComment = await Comments.findByPk(req.params.commentId)
    if (!replyedComment){
        return res.status(404).json({message: "no comment with this id"})
    }
    
    req.user.replyOn = req.params.commentId
    next()
}