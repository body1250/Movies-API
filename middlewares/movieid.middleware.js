import { Movies,Watchlist} from "../models/index.js";

export async function checkMovie(req,res, next){
    const movie = await Movies.findByPk(+req.params.movieId)
    
    if (!movie){
        return res.status(404).json({message: "No movie with this ID"})
    }

    //to check if this req sent from post and makes authintication to the user
    if (req.user){
        const movieInWatchlist = await Watchlist.findOne({where:{
            movieId: +req.params.movieId,
            userId: +req.user.id
        }})
        
        if (movieInWatchlist){
            req.movieInWatchList = true
        }else{
            req.movieInWatchList = false
        }
    }
    
    next()
}