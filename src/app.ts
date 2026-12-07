import express from "express";
import cors from "cors";
import path from "path";
import router from "./routes";
import { sendJSON } from "./utils/response";
import { errorHandler, notFound } from "./middlewares/error.middleware";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

app.get("/health", (_req, res) => sendJSON(res, 200, "ok", null));
app.use("/api/v1", router);

app.use(notFound);
app.use(errorHandler);

export default app;
