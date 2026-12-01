import { Watchlist,Movies } from "../models/index.js";

export async function addToWatchlist(req,res){
    if (req.movieInWatchList){
        return res.json({message: 'The movie is already in watchlist'})
    }

    const watchlist = await Watchlist.create({
        movieId:req.params.movieId,
        userId: req.user.id
    })

    res.status(201).json(watchlist)
}

export async function getWatchlist(req,res){
    const watchlist = await Watchlist.findAll({where:{userId: req.user.id},
    include:[
        {
            model: Movies,
            as: 'movie',
            attributes: ['id','name']
        }
    ]})
    res.status(200).json(watchlist)
}

export async function removeFromWatchlis(req,res) {
    if (!req.movieInWatchList){
        return res.json({message: "This movie isn't in the watchlist"})
    }

    await Watchlist.destroy({where:{
        movieId:req.params.movieId,
        userId: req.user.id}})

    res.status(204).json({message: 'movie deleted from watch list'})
}
