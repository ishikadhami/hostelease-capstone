import express from "express";
import { getDashboardSummary } from "../controllers/dashboardcontroller.js";
import {
  protect,
  allowRoles
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.get(
  "/",
  protect,
  allowRoles("warden", "admin"),
  getDashboardSummary
);

export default router;