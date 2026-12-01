import { Comments , Movies ,Users} from "../models/index.js";


export async function createComment(req,res) {
    const comment = await Comments.create({
        rating: req.body.rating,
        text :req.body.text,
        movieId: +(req.params.movieId ?? req.params.commentId),
        userId: req.user.id,
        replyOn: req.user.replyOn ?? null
    })

    res.status(201).json(comment)
}

export async function getCommentsByMovieId(req,res){ 
    const comments = await Comments.findAll({where:{movieId: req.params.movieId},
        include:[
            {model: Users,
            as: 'user',
            attributes:['id','name']
            },
            {model: Movies,
            as: 'movie',
            attributes:['id','name']
            },
        ]}
    )

    if(!comments){
        return res.status(404).json({message: 'there is no comments'})
    }

    res.status(200).json({count: comments.length, comments})
}

    
export async function getNumberOfRepliesOnComment(req,res) {

    const firstGenComments = await Comments.findAll({where:{replyOn : req.params.commentId}})
    
    let numberOfComments =+ 0

    async function getCommentsNumber(comments){
        //to sum the number of comments
        numberOfComments += comments.length

        //to check every comment in the list of comment if has another replyed comments
        for(const comment of comments){
            const recursionComments = await Comments.findAll({where:{replyOn : comment.id}})
            
            //if the comment has comments reply on it
            if (recursionComments.length > 0){
                await getCommentsNumber(recursionComments)
            }
        }
    }
    
    await getCommentsNumber(firstGenComments)

    res.status(200).json(numberOfComments)
}


