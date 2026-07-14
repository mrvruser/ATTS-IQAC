const Internship = require("../models/Internship");

// Add Internship
exports.addInternship = async (req, res) => {
  try {
    const item = new Internship(req.body);
    await item.save();
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json(error);
  }
};

// Get all Internships
exports.getInternships = async (req, res) => {
  const data = await Internship.find();
  res.json(data);
};

// Delete Internship by ID
exports.deleteInternship = async (req, res) => {
  await Internship.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};