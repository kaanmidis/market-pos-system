// src/modules/auth/auth.controller.js
import { findUserByEmail, validatePassword } from "./auth.service.js";
import { signToken } from "../../utils/jwt.js";

export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await findUserByEmail(email);
  if (!user) {
    return res.status(401).json({ message: "Kullanıcı bulunamadı" });
  }

  if (user.password !== password) {
    return res.status(401).json({ message: "Şifre yanlış" });
  }

  const token = signToken({
    user_id: user.id,
    role: user.role,
    company_id: user.company_id
  });

  res.json({
    token,
    user: {
      id: user.id,
      name: user.name,
      role: user.role,
      company_id: user.company_id
    }
  });
};
