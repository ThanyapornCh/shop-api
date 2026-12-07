import { Router } from "express";
import * as product from "../controllers/product.controller";
import * as order from "../controllers/order.controller";
import { authenticate, requireAdmin, requireUser } from "../middlewares/auth.middleware";
import { upload } from "../middlewares/upload.middleware";

const router = Router();

router.use(authenticate);

router.get("/", product.listProducts);
router.get("/:id", product.getProduct);
router.post("/", upload.single("image"), authenticate, requireAdmin, product.createProduct);
router.put("/:id", upload.single("image"), authenticate, requireAdmin, product.updateProduct);
router.delete("/:id", authenticate, requireAdmin, product.deleteProduct);

router.get("/:id/orders", order.listProductOrders);
router.post("/:id/orders", authenticate, requireUser, order.createOrder);

export default router;
