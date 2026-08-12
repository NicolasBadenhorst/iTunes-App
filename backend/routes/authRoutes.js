const express = require("express");
const { login } = require("../controllers/authController");

const router = express.Router();

//Route to generate JWT token
router.post("/login", login);

module.exports = router;