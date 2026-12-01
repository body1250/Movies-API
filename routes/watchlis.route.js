import express from 'express'
import * as watchlistController from '../controllers/watchlist.controller.js'
import { asynchandler } from '../utils/helpers.js'
import { authenticatUser } from '../middlewares/auth.middleware.js'
import { checkMovie } from '../middlewares/movieid.middleware.js'

const route = express.Router()

route.post('/:movieId', authenticatUser, asynchandler(checkMovie),asynchandler(watchlistController.addToWatchlist))
route.get('/', authenticatUser,asynchandler(watchlistController.getWatchlist))
route.delete('/:movieId', authenticatUser,asynchandler(checkMovie), asynchandler(watchlistController.removeFromWatchlis))


export default route