import { NextFunction, Request, Response } from "express";
import { sendList, sendJSON } from "../utils/response";
import { ProductModel } from "../models/product.model";

export const listProducts = async(req: Request, res: Response, next: NextFunction) => {
    try {
        const products = await ProductModel.find();
        return sendList(res, products);
    } catch (error) {
        next(error);
    }
};

export const getProduct = async(req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const product = await ProductModel.findById(id);
        if (!product) return sendJSON(res, 400, "product not found", null);
        return sendJSON(res, 200, "success", product);
    } catch(error) {
        next(error)
    }
}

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

export const updateProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const { name, price, description, stock } = req.body;
        const imagePath = req.file?.filename;
        const product = await ProductModel.findByIdAndUpdate(id, { name, price, description, image: imagePath, stock }, { new: true });
        if (!product) return sendJSON(res, 400, "product not found", null);
        return sendJSON(res, 200, "product updated successfully", product);
    } catch (error) {
        next(error);
    }
}

export const deleteProduct =  async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const product = await ProductModel.findByIdAndDelete(id);
        if (!product) return sendJSON(res, 400, "product not found", null);
        return sendJSON(res, 200, "product deleted successfully", product)
    } catch(error) {
        next(error)
    }
}
