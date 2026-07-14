const express = require("express");
const router = express.Router();

const {
  addMou,
  getMous,
  deleteMou,
} = require("../controllers/mouController");

router.post("/add", addMou);
router.get("/", getMous);
router.delete("/:id", deleteMou);

module.exports = router;