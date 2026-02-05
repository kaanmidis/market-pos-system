// src/modules/auth/role.guard.js
export const roleGuard = (roles = []) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Rol yetkisi yok" });
    }
    next();
  };
};
