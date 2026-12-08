import { Request, Response, NextFunction } from "express";
import { sendList, sendJSON } from "../utils/response";

import { ProductModel } from "../models/product.model";
import { OrderModel } from "../models/order.model";
import { UserModel } from "../models/user.model";


// TODO: OrderModel.find().populate("product")
export const listOrders = async (req: Request, res: Response, next: NextFunction) => {
    try{
        const orders = await OrderModel.find().populate("productId").populate("userId", "-password");
        return sendList(res, orders);
    } catch(error) {    
        next(error)
    }
}

// TODO: OrderModel.find({ product: id })
export const listProductOrders = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id: productIdFromParams } = req.params as { id: string };
        const orders = await OrderModel.find({ productId: productIdFromParams }).populate("productId").populate("userId");
        return sendList(res, orders);
    } catch(error) {
        next(error);
    }
}

// TODO: ถ้า quantity > product.stock -> 400 "ไม่สามารถเพิ่ม Order ได้"
//       ไม่เกิน -> บันทึก Order และลด stock -> 201
export const createOrder = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id : productIdFromParams } = req.params as { id: string };
        // const userId = req.user!.id;
        const { userId, quantity } = req.body as { userId: string, quantity: number };
        const product = await ProductModel.findById(productIdFromParams);
        const user = await UserModel.findById(userId);
        if(!product) {
            return sendJSON(res, 404, 'product not found', null);
        }
        if(!user) {
            return sendJSON(res, 404, 'user not found', null);
        }
        if(quantity > product.stock) {
            return sendJSON(res, 400, "Not enough stock", null);
        }

        const order = await OrderModel.create({
            productId: product._id,
            userId: user._id,
            quantity,
        });

        product.stock -= quantity;
        await product.save();

        return sendJSON(res, 201, "Order created successfully", order);
    } catch(error) {
        next(error);
    }
};
