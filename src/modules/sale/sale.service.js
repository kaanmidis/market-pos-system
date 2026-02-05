// src/modules/sale/sale.service.js
import { pool } from "../../config/db.js";

export const createSale = async (items, user, payment_method) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    let total = 0;
    
    const userId = user.id || user.user_id; 

    const saleRes = await client.query(
      `
      INSERT INTO sales (company_id, user_id, total, payment_method)
      VALUES ($1, $2, 0, $3)
      RETURNING id
      `,
      [user.company_id, userId, payment_method || 'CASH']
    );

    const saleId = saleRes.rows[0].id;

    for (const item of items) {
      const productRes = await client.query(
        `SELECT id, price, stock FROM products WHERE id = $1 AND company_id = $2 FOR UPDATE`,
        [item.product_id, user.company_id]
      );

      const product = productRes.rows[0];

      if (!product || product.stock < item.quantity) {
        throw new Error(`${product?.name || 'Ürün'} için stok yetersiz!`);
      }

      const lineTotal = product.price * item.quantity;
      total += lineTotal;

      await client.query(
        `UPDATE products SET stock = stock - $1 WHERE id = $2`,
        [item.quantity, product.id]
      );

      await client.query(
        `INSERT INTO sale_items (sale_id, product_id, quantity, price) VALUES ($1, $2, $3, $4)`,
        [saleId, product.id, item.quantity, product.price]
      );
    }

    await client.query(
      `UPDATE sales SET total = $1 WHERE id = $2`,
      [total, saleId]
    );

    await client.query("COMMIT");
    return { saleId, total };
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
};