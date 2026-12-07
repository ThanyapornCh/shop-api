import { Router } from "express";
import * as order from "../controllers/order.controller";
import { authenticate } from "../middlewares/auth.middleware";

const router = Router();

router.get("/", authenticate, order.listOrders);

export default router;
