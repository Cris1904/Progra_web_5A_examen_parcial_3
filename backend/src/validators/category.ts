import { body, param } from "express-validator";

export const createCategoryValidator = [
    body('name')
        .isString().withMessage('category name must be text')
        .trim().notEmpty().withMessage('category name is required')
    ,
    body('description')
        .isString().withMessage('category description must be text')
        .trim().notEmpty().withMessage('category description is required')
    ,
];
