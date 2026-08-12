const express = require("express");

const router = express.Router();

const { searchMedia } = require("../controllers/searchController");
const { jwtMiddleware } = require("../middleware/jwtMiddleware");

//Search route
router.get("/search", jwtMiddleware, searchMedia);

module.exports = router;