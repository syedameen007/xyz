import Interview from "../Models/Interview.js";

export const getFinalResult = async (req, res) => {
  const interview = await Interview.findOne({ userId: req.user.id });

  if (!interview || !interview.completed) {
    return res.status(400).json({ message: "Interview not completed" });
  }

  const totalScore = interview.rounds.reduce((sum, r) => sum + r.score, 0);

  res.json({
    role: interview.role,
    rounds: interview.rounds,
    totalScore
  });
};
