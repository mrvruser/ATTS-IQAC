const express = require("express");
const router = express.Router();

const {
  addInternship,
  getInternships,
  deleteInternship,
} = require("../controllers/internshipController");

router.post("/add", addInternship);
router.get("/", getInternships);
router.delete("/:id", deleteInternship);

module.exports = router;