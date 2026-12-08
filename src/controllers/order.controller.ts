import { Request, Response, NextFunction } from "express";
import { sendList, sendJSON } from "../utils/response";

import { ProductModel } from "../models/product.model";
import { OrderModel } from "../models/order.model";
import { AuthRequest } from "../middlewares/auth.middleware";


export const listOrders = async (req: Request, res: Response, next: NextFunction) => {
    try{
        const orders = await OrderModel.find().populate("productId").populate("userId", "-password");
        return sendList(res, orders);
    } catch(error) {    
        next(error)
    }
}

export const listProductOrders = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id: productIdFromParams } = req.params as { id: string };
        const orders = await OrderModel.find({ productId: productIdFromParams }).populate("productId").populate("userId", "-password");
        return sendList(res, orders);
    } catch(error) {
        next(error);
    }
}

export const createOrder = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const { id : productIdFromParams } = req.params as { id: string };
        const userId = req.user!.id;

        const { quantity } = req.body as { quantity: unknown };
        if (typeof quantity !== "number" || !Number.isInteger(quantity) || quantity <= 0) {
            return sendJSON(res, 400, "invalid quantity", null);
        }

        const product = await ProductModel.findOneAndUpdate(
            { _id: productIdFromParams, stock: { $gte: quantity } },
            { $inc: { stock: -quantity } },
            { new: true }
        );
        if(!product) {
            const exists = await ProductModel.exists({ _id: productIdFromParams });
            if(!exists) {
                return sendJSON(res, 400, "product not found", null);
            }
            return sendJSON(res, 400, "ไม่สามารถเพิ่ม Order ได้", null);
        }

        const order = await OrderModel.create({
            productId: product._id,
            userId,
            quantity,
        });

        return sendJSON(res, 201, "Order created successfully", order);
    } catch(error) {
        next(error);
    }
};
