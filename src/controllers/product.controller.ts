import { NextFunction, Request, Response } from "express";
import { sendList, sendJSON } from "../utils/response";
import { ProductModel } from "../models/product.model";

// TODO: ProductModel.find()
export const listProducts = async(req: Request, res: Response, next: NextFunction) => {
    try {
        const products = await ProductModel.find();
        return sendList(res, products);
    } catch (error) {
        next(error);
    }
};

// TODO: ProductModel.findById(id)
export const getProduct = async(req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const product = await ProductModel.findById(id);
        return sendJSON(res, 200, "product fetched successfully", product);
    } catch(error) {
        next(error)
    }
}

// TODO: ProductModel.create({ ...req.body, image: req.file?.filename })
export const createProduct = async(req: Request, res: Response, next: NextFunction) => {
    try {
        const { name, price, description, stock } = req.body;
        const imagePath = req.file?.filename;
        const product = await ProductModel.create({ name, price, description, image: imagePath, stock});
        return sendJSON(res, 201, "product created successfully", product);
    } catch (error) {
        next(error);
    }
};

// TODO: ProductModel.findByIdAndUpdate(id, body, { new: true })
export const updateProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const { name, price, description, image, stock } = req.body;
        const product = await ProductModel.findByIdAndUpdate(id, { name, price, description, image, stock }, { new: true });
        return sendJSON(res, 200, "product updated successfully", product);
    } catch (error) {
        next(error);
    }
}

// TODO: ProductModel.findByIdAndDelete(id)
export const deleteProduct =  async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const product = await ProductModel.findByIdAndDelete(id);
        return sendJSON(res, 200, "product deleted successfully", product)
    } catch(error) {
        next(error)
    }
}
