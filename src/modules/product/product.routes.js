import express from "express";
import { getByBarcode, addProduct, addStockWithCost, updateProduct } from "./product.controller.js";
import { authGuard } from "../auth/auth.middleware.js";
import { pool } from "../../config/db.js";

const router = express.Router();

router.get("/barcode/:barcode", authGuard, getByBarcode);
router.post("/", authGuard, addProduct);

router.post("/add-stock-cost", authGuard, addStockWithCost);
router.put("/:id", authGuard, updateProduct);

router.get("/:id", authGuard, async (req, res) => {
    const { id } = req.params;
    const { company_id } = req.user;
    try {
        const result = await pool.query(
            "SELECT * FROM products WHERE id = $1 AND company_id = $2",
            [id, company_id]
        );
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Ürün getirme hatası" });
    }
});

export default router;
