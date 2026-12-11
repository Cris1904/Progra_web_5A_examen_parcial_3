
import type { Request, Response } from "express";
import { Category } from "../models";
//import { Product } from "../models/index.ts";

export class CategoryController {

  public async createCategory(req: Request, res: Response) {
    try {
      //we recibe name and description
      const name = String(req.body.name).trim();
      const description = String(req.body.description).trim();

      //we return 400 if are missing a obligatory field
      if (!name || !description) {
        res.status(400).json({ message: "some data (name or description) is required" });
      }

      //we return 409 if the category name exists
      const nameExists = await Category.findOne({ where: { name } });
      if (nameExists) {
        res.status(409).json({ message: "name exists" });
      }

      //we save on DB
      const category = new Category();
      category.name = name;
      category.description = description;
      await category.save();

      res.status(201).json({ message: "category created", category });
    } catch (error) {
      res.status(500).json({ message: "internal server error" });
    }
  }

  public async getCategories(req: Request, res: Response) {
    try {
      const limit = Number(req.query.limit ?? 10);
      const page = Number(req.query.page ?? 1);

      //if someone is not correct we send status 400
      if (!limit || !page) {
        res.status(400).json({ message: "data is invalid" });
      }

      const offset = (page - 1) * limit;
      const categories = await Category.findAll({ limit, offset });
      const count = await Category.count();

      //are missing "total con el número total de categorías y totalPages con el número total de páginas" check what would be "count"
      res.status(200).json({
        data: categories,
        page,
        limit,
        count
      });
    } catch (error) {
      res.status(500).json({ message: "internal server error" });
    }
  }

}
