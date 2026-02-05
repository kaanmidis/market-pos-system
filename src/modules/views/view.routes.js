import express from "express";
const router = express.Router();
import { authGuard } from "../auth/auth.middleware.js";

router.get("/login", (req, res) => res.render("login"));

router.get("/pos", (req, res) => {
    res.render("pos");
});

router.get("/dashboard", (req, res) => {
    res.render("dashboard");
});

router.get("/inventory", (req, res) => {
    res.render("inventory_management"); 
});

router.get("/", (req, res) => res.redirect("/login"));

router.get("/reports", (req, res) => res.render("reports"));

export default router;