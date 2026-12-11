import { Router } from "express";
import { paginationValidator } from "../validators/pagination.ts";
import { validate } from "../middlewares/validateData.ts";
import { CategoryController } from "../controllers/categories.controller.ts";
import { createCategoryValidator } from "../validators/category.ts";


export class CategoryRoutes {
    static get router(): Router {
        const router = Router();
        const categoryController = new CategoryController();

        //router.post('/', createProductValidator, validate, productController.createProduct);

        router.post('/', createCategoryValidator, validate, categoryController.createCategory);
        
        //router.get('/', paginationValidator, validate, productController.getProducts);
       
        router.get('/', paginationValidator, validate, categoryController.getCategories);


        return router;
    }
}

