import express from 'express'
import * as commentController from '../controllers/comments.controller.js'
import { asynchandler } from '../utils/helpers.js'
import { authenticatUser } from '../middlewares/auth.middleware.js'
import { checkMovie } from '../middlewares/movieid.middleware.js'
import {makeReply} from '../middlewares/comment.middleware.js'
import { commentValidator } from '../validators/comment.validator.js'
import { validateRequest } from '../middlewares/validator.middleware.js'

const router = express.Router()

router.post('/:movieId',commentValidator(),validateRequest, authenticatUser,asynchandler(checkMovie), asynchandler(commentController.createComment))
router.post('/:movieId/:commentId',commentValidator(),validateRequest, authenticatUser,asynchandler(checkMovie),asynchandler(makeReply), asynchandler(commentController.createComment))
router.get('/:movieId',asynchandler(checkMovie) ,asynchandler(commentController.getCommentsByMovieId))
router.get('/:movieId/:commentId',asynchandler(checkMovie) ,asynchandler(commentController.getNumberOfRepliesOnComment))

export default router