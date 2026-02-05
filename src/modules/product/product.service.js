import { pool } from "../../config/db.js";

export const findByBarcode = async (barcode, company_id) => {
  const result = await pool.query(
    `
    SELECT id, name, barcode, price, stock
    FROM products
    WHERE barcode = $1 AND company_id = $2
    `,
    [barcode, company_id]
  );

  return result.rows[0];
};

export const createProduct = async (
  name,
  barcode,
  price,
  stock,
  company_id
) => {
  const result = await pool.query(
    `
    INSERT INTO products (name, barcode, price, stock, company_id)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *
    `,
    [name, barcode, price, 0, company_id]
  );

  return result.rows[0];
};
