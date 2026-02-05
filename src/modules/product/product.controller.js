// src/modules/product/product.controller.js
import { findByBarcode, createProduct } from "./product.service.js";
import { pool } from "../../config/db.js";

export const getByBarcode = async (req, res) => {
  const { barcode } = req.params;
  const { company_id } = req.user;

  const product = await findByBarcode(barcode, company_id);

  if (!product) {
    return res.status(404).json({ message: "Ürün bulunamadı" });
  }

  res.json(product);
};

export const addProduct = async (req, res) => {
  const { name, barcode, price, stock } = req.body;
  const { company_id } = req.user;

  const product = await createProduct(
    name,
    barcode,
    price,
    stock,
    company_id
  );

  res.status(201).json(product);
};


export const updateProduct = async (req, res) => {
    const { id } = req.params;
    const { name, barcode, price, min_stock } = req.body;
    try {
        await pool.query(
            "UPDATE products SET name = $1, barcode = $2, price = $3, min_stock = $4 WHERE id = $5 AND company_id = $6",
            [name, barcode, price, min_stock, id, req.user.company_id]
        );
        res.json({ message: "Ürün güncellendi" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const addStockWithCost = async (req, res) => {
    const { product_id, quantity, total_cost, purchase_price } = req.body;
    const client = await pool.connect();
    try {

        if(quantity <= 0 || total_cost <= 0 || purchase_price <= 0) {
            await client.query("ROLLBACK");
            return res.status(400).json({ message: "Geçersiz giriş değerleri" });
        }
        await client.query("BEGIN"); 
        await client.query(
            "UPDATE products SET stock = stock + $1, purchase_price = $2 WHERE id = $3 AND company_id = $4",
            [quantity, purchase_price, product_id, req.user.company_id]
        );

        await client.query(
            "INSERT INTO purchase_history (product_id, company_id, quantity, total_cost) VALUES ($1, $2, $3, $4)",
            [product_id, req.user.company_id, quantity, total_cost]
        );

        await client.query("COMMIT");
        res.json({ message: "Stok girişi ve gider kaydı başarılı" });
    } catch (err) {
        await client.query("ROLLBACK");
        res.status(500).json({ message: err.message });
    } finally {
        client.release();
    }
};