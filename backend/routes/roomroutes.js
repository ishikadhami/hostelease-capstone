import express from "express";
import {
  getRooms,
  createRoom,
  assignStudent,
  getStudents
} from "../controllers/roomcontroller.js";
import {
  protect,
  allowRoles
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getRooms);
router.get("/students", protect, allowRoles("warden", "admin"), getStudents);
router.post("/", protect, allowRoles("warden", "admin"), createRoom);
router.post(
  "/:roomId/assign",
  protect,
  allowRoles("warden", "admin"),
  assignStudent
);

export default router;