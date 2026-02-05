import express from "express";
import { lowStockList } from "./stock.controller.js";
import { authGuard } from "../auth/auth.middleware.js";

const router = express.Router();

router.get("/low-stock", authGuard, lowStockList);

export default router;
