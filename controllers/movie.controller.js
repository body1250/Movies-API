import { Movies } from "../models/movies.model.js";

export async function getMovie(req,res){
    const movie = await Movies.findByPk(req.params.movieId)

    res.status(200).json(movie)
}

export async function getMovies(req,res){
    const movies = await Movies.findAll()

    res.status(200).json(movies)
}

export async function createmovie(req,res){
    const movie = await Movies.create({
        name: req.body.name,
        genre: req.body.genre,
        releaseDate: req.body.releaseDate,
    })

    res.status(201).json(movie)
}

export async function updateMovie(req, res){
    const movie = await Movies.findByPk(req.params.movieId)

    movie.name = req.body.name
    movie.genre = req.body.genre
    movie.releaseDate = req.body.releaseDate

    movie.save()
    res.status(201).json(movie)
}

export async function deleteMovie(req, res){
    const movie = await Movies.findByPk(req.params.movieId)

    movie.destroy()
    res.status(204).json({message: 'movie deleted'})
}
