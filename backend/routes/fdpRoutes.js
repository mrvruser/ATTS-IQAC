const express = require("express");
const router = express.Router();

const {
  addFdp,
  getFdps,
  deleteFdp,
} = require("../controllers/fdpController");

router.post("/add", addFdp);
router.get("/", getFdps);
router.delete("/:id", deleteFdp);

module.exports = router;