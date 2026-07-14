const Mou = require("../models/Mou");

// Add MOU
exports.addMou = async (req, res) => {
  try {
    const item = new Mou(req.body);
    await item.save();
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json(error);
  }
};

// Get all MOUs
exports.getMous = async (req, res) => {
  const data = await Mou.find();
  res.json(data);
};

// Delete MOU by ID
exports.deleteMou = async (req, res) => {
  await Mou.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};