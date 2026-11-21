import express from "express";
import {
  getComplaints,
  createComplaint,
  updateComplaintStatus
} from "../controllers/complaintcontroller.js";
import {
  protect,
  allowRoles
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getComplaints);
router.post("/", protect, allowRoles("student"), createComplaint);
router.patch(
  "/:complaintId/status",
  protect,
  allowRoles("warden", "admin"),
  updateComplaintStatus
);

export default router;