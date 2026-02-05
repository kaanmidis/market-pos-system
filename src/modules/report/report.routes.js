// src/modules/report/report.routes.js
import express from "express";
import { getAnalyticsController,getAdvancedInventoryController } from "./report.controller.js";
import { authGuard } from "../auth/auth.middleware.js";

const router = express.Router();

router.get("/inventory-advanced", authGuard, getAdvancedInventoryController);
router.get("/dashboard-analytics", authGuard, getAnalyticsController);
export default router;