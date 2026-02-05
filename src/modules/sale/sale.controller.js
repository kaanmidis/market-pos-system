// src/modules/sale/sale.controller.js
import { createSale } from "./sale.service.js";

export const makeSale = async (req, res) => {
  try {
    const { items, payment_method } = req.body;
    
    if (!items || items.length === 0) {
      return res.status(400).json({ message: "Sepet boş olamaz!" });
    }

    const result = await createSale(items, req.user, payment_method);
    res.status(201).json(result);
  } catch (err) {
    console.error("Satış Hatası:", err.message);
    res.status(400).json({ message: err.message });
  }
};