import { body } from "express-validator";

export function movieValidator(){
    return[
        body('name').notEmpty().withMessage('the name is required'),
        body('genre').notEmpty().withMessage('gerne is required'),
        body('genre').isString().withMessage('genre must be a string'),
        body('releaseDate').notEmpty().withMessage('releaseDate is required'),
        body('releaseDate').isNumeric().withMessage('the releaseDate must be a number')
    ]
}
