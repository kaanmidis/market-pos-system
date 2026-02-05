// src/modules/auth/auth.middleware.js
import { verifyToken } from "../../utils/jwt.js";

export const authGuard = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header) {
    return res.status(401).json({ message: "Token yok" });
  }

  const token = header.split(" ")[1];
  try {
    req.user = verifyToken(token);
    next();
  } catch {
    res.status(401).json({ message: "Geçersiz token" });
  }
};
