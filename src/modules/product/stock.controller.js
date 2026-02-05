import { getLowStockProducts } from "./stock.service.js";

export const lowStockList = async (req, res) => {
  const { company_id } = req.user;
  const products = await getLowStockProducts(company_id);
  res.json(products);
};
