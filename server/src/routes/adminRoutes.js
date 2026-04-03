import express from "express";
import { getAdminDashboard } from "../controllers/adminController.js";
import { permit, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/dashboard", protect, permit("admin"), getAdminDashboard);

export default router;
