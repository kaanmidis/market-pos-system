import express from "express";
import { makeSale } from "./sale.controller.js";
import { authGuard } from "../auth/auth.middleware.js";
const router = express.Router();

router.post("/", authGuard, makeSale);

export default router;
