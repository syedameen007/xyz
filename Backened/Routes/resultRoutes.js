import express from "express";
import { getFinalResult } from "../Controllers/resultController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", authMiddleware, getFinalResult);

export default router;
