import express from "express";
import { getAllInterviews, updateDecision } from "../Controllers/adminController.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

router.get("/interviews", adminMiddleware, getAllInterviews);
router.post("/interviews/:id", adminMiddleware, updateDecision);

export default router;
