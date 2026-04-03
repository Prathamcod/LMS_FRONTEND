import express from "express";
import { executeStudentCode } from "../controllers/codeController.js";
import {
	getCourseCertificate,
	getStudentDashboard,
	updateCourseProgress,
} from "../controllers/studentController.js";
import { permit, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/dashboard", protect, permit("student"), getStudentDashboard);
router.patch(
	"/courses/:courseId/progress",
	protect,
	permit("student"),
	updateCourseProgress
);
router.get(
	"/courses/:courseId/certificate",
	protect,
	permit("student"),
	getCourseCertificate
);
router.post("/code/execute", protect, permit("student"), executeStudentCode);

export default router;
