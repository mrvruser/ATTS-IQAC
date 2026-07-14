const express = require("express");
const router = express.Router();

const {
  addNptel,
  getNptels,
  deleteNptel,
} = require("../controllers/nptelController");

router.post("/add", addNptel);
router.get("/", getNptels);
router.delete("/:id", deleteNptel);

module.exports = router;