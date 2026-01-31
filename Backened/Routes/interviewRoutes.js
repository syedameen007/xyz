import express from "express";
import {
  startInterview,
  getInterview,
  completeRound
} from "../Controllers/interviewController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/start", authMiddleware, startInterview);
router.get("/", authMiddleware, getInterview);
router.post("/complete-round", authMiddleware, completeRound);

export default router;
