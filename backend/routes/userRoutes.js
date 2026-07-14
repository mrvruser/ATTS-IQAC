const express = require("express");
const router = express.Router();

const {
    registerUser,
    getUsers
} = require("../controllers/userController");

const {
    protect,
    authorize
} = require("../middleware/authMiddleware");

// Register User
router.post("/register", protect,

authorize(

"Admin",

"HoD"

),

registerUser);


// Get All Users
router.get("/", getUsers);


module.exports = router;