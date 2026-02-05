import { pool } from "../../config/db.js";

export const getLowStockProducts = async (company_id) => {
  const result = await pool.query(
    `
    SELECT id, name, stock, min_stock
    FROM products
    WHERE company_id = $1
      AND stock <= min_stock
    ORDER BY stock ASC
    `,
    [company_id]
  );

  return result.rows;
};
