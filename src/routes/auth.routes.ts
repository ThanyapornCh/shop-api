import { Router } from "express";
import * as auth from "../controllers/auth.controller";
import { authenticate, requireAdmin } from "../middlewares/auth.middleware";

const router = Router();

router.get("/users",requireAdmin, authenticate, auth.getAllUsers);

router.post("/login", auth.login);
router.post("/register", auth.register);
router.put("/users/:id/approve", authenticate, requireAdmin, auth.approveUser);

export default router;
