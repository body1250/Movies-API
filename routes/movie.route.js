import express from 'express'
import * as movieController from '../controllers/movie.controller.js'
import { asynchandler } from '../utils/helpers.js'
import { authinticateAdmin } from '../middlewares/amdin.middleware.js'
import { authenticatUser } from '../middlewares/auth.middleware.js'
import { checkMovie } from '../middlewares/movieid.middleware.js'
import { movieValidator } from '../validators/movie.validator.js'
import { validateRequest } from '../middlewares/validator.middleware.js'

const router = express.Router()

router.get("/:movieId", 
 asynchandler(checkMovie),
 asynchandler(movieController.getMovie))
 
router.get("/", asynchandler(movieController.getMovies))

router.post('/',
    movieValidator(),
    validateRequest,
    authenticatUser,
    asynchandler(authinticateAdmin),
    asynchandler(movieController.createmovie))

router.put("/:movieId",
    movieValidator(),
    validateRequest,
    authenticatUser,
    asynchandler(authinticateAdmin),
    asynchandler(checkMovie),
    asynchandler(movieController.updateMovie))

router.delete("/:movieId",
     authenticatUser,
    asynchandler(authinticateAdmin),
    asynchandler(checkMovie),
    asynchandler(movieController.deleteMovie))


export default router