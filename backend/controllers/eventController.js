const Event = require("../models/Event");

// Add Event
exports.addEvent = async (req, res) => {
  try {
    const event = new Event(req.body);
    await event.save();
    res.status(201).json({
      message: "Event Added",
      event,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get all Events
exports.getEvents = async (req, res) => {
  try {
    const data = await Event.find();
    res.json(data);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete Event by ID
exports.deleteEvent = async (req, res) => {
  try {
    await Event.findByIdAndDelete(req.params.id);
    res.json({
      message: "Deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};