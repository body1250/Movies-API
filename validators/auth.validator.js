import { body } from "express-validator";

export function loginValidator(){
    return[
        body('email').notEmpty().withMessage('email is required'),
        body('email').isEmail().withMessage('email is invalid'),
        body('password').notEmpty().withMessage('Password is required'),
    ]
}

export function registerValidator(){
    return[
        body('email').notEmpty().withMessage('email is required'),
        body('email').isEmail().withMessage('email is invalid'),
        body('password').notEmpty().withMessage('Password is required'),
        body('name').notEmpty().withMessage('username is required'),
    ]
}