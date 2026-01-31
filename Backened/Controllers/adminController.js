import Interview from "../Models/Interview.js";

export const getAllInterviews = async (req, res) => {
  const interviews = await Interview.find().populate("userId");
  res.json(interviews);
};

export const updateDecision = async (req, res) => {
  const { decision } = req.body;

  const interview = await Interview.findById(req.params.id);
  interview.decision = decision;

  await interview.save();
  res.json(interview);
};
