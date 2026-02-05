// src/modules/auth/company.guard.js
export const companyGuard = (req, res, next) => {
  const { role, company_id } = req.user;

  if (role === "OWNER") return next();

  if (req.params.company_id) {
    if (Number(req.params.company_id) !== company_id) {
      return res.status(403).json({ message: "Yetkisiz şirket erişimi" });
    }
  }

  next();
};
