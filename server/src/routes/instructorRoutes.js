import express from "express";
import {
  createCourse,
  getInstructorDashboard,
  listInstructorCourses,
} from "../controllers/instructorController.js";
import { permit, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/dashboard", protect, permit("instructor"), getInstructorDashboard);
router.get("/courses", protect, permit("instructor"), listInstructorCourses);
router.post("/courses", protect, permit("instructor"), createCourse);

export default router;
