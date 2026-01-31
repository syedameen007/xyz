import aiQuestions from "../config/aiQuestions.js";
import Interview from "../Models/Interview.js";

export const getAIQuestions = async (req, res) => {
  const { roundType } = req.params;
  const interview = await Interview.findOne({ userId: req.user.id });

  if (!interview) return res.status(404).json({ message: "Interview not found" });

  const questions = aiQuestions[interview.role]?.[roundType] || [];

  res.json(questions);
};
