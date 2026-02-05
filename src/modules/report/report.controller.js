import { getDailyReport, getStoreAnalytics } from "./report.service.js";

export const dailyReport = async (req, res) => {
  const { company_id, role } = req.user;
  const date = req.query.date || new Date().toISOString().slice(0, 10);

  const report = await getDailyReport(company_id, date);
  res.json(report);
};

import { getInventoryByStore } from "./report.service.js";

export const getAdvancedInventoryController = async (req, res) => {
    try {
        const { filter, search } = req.query;
        const products = await getInventoryByStore(req.user.company_id, filter, search);
        res.json(products);
    } catch (err) {
        console.error("HATA:", err.message);
        res.status(500).json({ message: "Veritabanı hatası!" });
    }
};

export const getAnalyticsController = async (req, res) => {
    try {
        const data = await getStoreAnalytics(req.user.company_id);
        res.json(data);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Analiz hatası" });
    }
};