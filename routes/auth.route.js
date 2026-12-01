import express from 'express'
import * as authControllers from '../controllers/auth.controllers.js'
import { asynchandler } from '../utils/helpers.js'
import { authenticatUser } from '../middlewares/auth.middleware.js'
import { loginValidator, registerValidator } from '../validators/auth.validator.js'
import { validateRequest } from '../middlewares/validator.middleware.js'

const router = express.Router()

router.post('/register',
    registerValidator(),
    validateRequest,
    asynchandler(authControllers.register))

router.post('/login',loginValidator(),validateRequest ,asynchandler(authControllers.login))

router.get('/me',authenticatUser ,asynchandler(authControllers.getCurrentUser) )

export default router
