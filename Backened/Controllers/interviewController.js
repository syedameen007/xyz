import Interview from "../Models/Interview.js";
import roleRounds from "../config/roleRounds.js";

/**
 * START INTERVIEW
 */
export const startInterview = async (req, res) => {
  try {
    const { role } = req.body;
    const userId = req.user.id;

    if (!roleRounds[role]) {
      return res.status(400).json({ message: "Invalid role" });
    }

    const interview = await Interview.create({
      userId,
      role,
      rounds: roleRounds[role]
    });

    res.json(interview);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * GET INTERVIEW STATUS
 */
export const getInterview = async (req, res) => {
  const interview = await Interview.findOne({ userId: req.user.id });
  res.json(interview);
};

/**
 * COMPLETE ROUND
 */
export const completeRound = async (req, res) => {
  const { roundId, score } = req.body;

  const interview = await Interview.findOne({ userId: req.user.id });

  const round = interview.rounds.find(r => r.roundId === roundId);
  if (!round) return res.status(404).json({ message: "Round not found" });

  round.status = "completed";
  round.score = score;

  interview.currentRound += 1;

  if (interview.currentRound > interview.rounds.length) {
    interview.completed = true;
  }

  await interview.save();
  res.json(interview);
};
