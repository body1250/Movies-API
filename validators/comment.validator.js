import { body } from "express-validator";

export function commentValidator(){
    return[
        body('rating').notEmpty().withMessage('rating is required'),
        body('text').notEmpty().withMessage('text is required'),
        body('text').isString().withMessage('text is must be a message'),
        
    ]
}
