// app.js
import express from "express";
import path from "path";
import { fileURLToPath } from "url";

import authRoutes from "./modules/auth/auth.routes.js";
import productRoutes from "./modules/product/product.routes.js";
import saleRoutes from "./modules/sale/sale.routes.js";
import reportRoutes from "./modules/report/report.routes.js";
import stockRoutes from "./modules/product/stock.routes.js";
import cancelRoutes from "./modules/sale/cancel.routes.js";

import viewRoutes from "./modules/views/view.routes.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true })); 

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

app.use("/", viewRoutes);

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/products", stockRoutes);
app.use("/api/sales", saleRoutes);
app.use("/api/sales", cancelRoutes);
app.use("/api/reports", reportRoutes);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Sunucu tarafında bir hata oluştu!" });
});

export default app;