import { NextFunction, Request, Response } from "express";
import { sendJSON, sendCreated, sendOne, sendList } from "../utils/response";
import { hashPassword, comparePassword } from "../utils/password";
import { signToken } from "../utils/jwt";

import { UserModel } from "../models/user.model";


// TODO: หา user -> comparePassword -> เช็ก approved -> signToken
export const login = async (req: Request, res: Response, next: NextFunction) => {
    try{
        const { username, password } = req.body;
        if(!username || !password) {
            return sendJSON(res, 400, "missing required fields", null);
        }
        const user = await UserModel.findOne({username});
        console.log("user", user);
        if(!user) {
            return sendJSON(res, 400, "invalid credentials", null);
        }
        const isPasswordValid = await comparePassword(password, user.password);
        if(!isPasswordValid) {
            return sendJSON(res, 400, "invalid credentials", null);
        }

        if(!user.approved) {
            return sendJSON(res, 400, "user not approved", null);
        }

        return sendJSON(res, 200, "login successfully", {
            id: user._id,
            username: user.username,
            role: user.role,
            approved: user.approved,
            token: signToken({ id: user._id.toString(), role: user.role}),
        })

    } catch(error) {
        next(error);
    }
}

// TODO: hashPassword -> UserModel.create (approved = false)
export const register = async (req: Request, res: Response, next: NextFunction) =>  {
    try {
        const { username, password, role } = req.body;
        if (!username || !password || !role) {
            return sendJSON(res, 400, "missing required fields", null);
        }
        const exists = await UserModel.exists({ username });
        if (exists) {
            return sendJSON(res, 400, "username already exists", null);
        }
        const user = await UserModel.create({ 
            username, 
            password: await hashPassword(password), 
            role,
            approved: false 
        });
        return sendCreated(res, {
            id: user._id,
            username: user.username,
            role: user.role,
            approved: user.approved,
        });
    } catch (error) {
        next(error);
    }
};

// TODO: UserModel.findByIdAndUpdate(id, { approved: true })
export const approveUser = async(req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const user = await UserModel.findByIdAndUpdate(id, { approved: true }, { new: true }).select("-password");
        return sendOne(res, user);
    } catch (error) {
        next(error);
    }
}

export const getAllUsers = async(req: Request, res: Response, next: NextFunction) => {
    try {
        const users = await UserModel.find().select("-password");
        return sendList(res, users);
    } catch (error) {
        next(error);
    }
}