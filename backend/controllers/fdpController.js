const Fdp = require("../models/Fdp");

// Add FDP/Training Activity
exports.addFdp = async (req, res) => {
  try {
    const item = new Fdp(req.body);
    await item.save();
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json(error);
  }
};

// Get all FDP records
exports.getFdps = async (req, res) => {
  const data = await Fdp.find();
  res.json(data);
};

// Delete FDP record by ID
exports.deleteFdp = async (req, res) => {
  await Fdp.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};