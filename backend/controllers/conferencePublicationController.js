const ConferencePublication = require("../models/ConferencePublication");

// ADD Publication
exports.addPublication = async (req, res) => {
  try {
    const publication = new ConferencePublication(req.body);
    await publication.save();
    res.status(201).json({
      message: "Conference Publication Added",
      publication,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET all Publications
exports.getPublications = async (req, res) => {
  try {
    const data = await ConferencePublication.find();
    res.json(data);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE Publication by ID
exports.deletePublication = async (req, res) => {
  try {
    await ConferencePublication.findByIdAndDelete(req.params.id);
    res.json({
      message: "Deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};