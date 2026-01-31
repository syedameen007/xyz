import express from "express";
import { getAIQuestions } from "../Controllers/aiController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/:roundType", authMiddleware, getAIQuestions);

export default router;
