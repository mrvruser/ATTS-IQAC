const Nptel = require("../models/Nptel");

// Add NPTEL Course Completion
exports.addNptel = async (req, res) => {
  try {
    const item = new Nptel(req.body);
    await item.save();
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json(error);
  }
};

// Get all NPTEL records
exports.getNptels = async (req, res) => {
  const data = await Nptel.find();
  res.json(data);
};

// Delete NPTEL record by ID
exports.deleteNptel = async (req, res) => {
  await Nptel.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};