// src/modules/auth/auth.service.js
import { pool } from "../../config/db.js";
import bcrypt from "bcrypt";

export const findUserByEmail = async (email) => {
  const result = await pool.query(
    `SELECT * FROM users WHERE email = $1`,
    [email]
  );
  return result.rows[0];
};

export const validatePassword = async (plain, hashed) => {
  return bcrypt.compare(plain, hashed);
};
