const express = require("express");
const router = express.Router();

const { displayAllShows } = require("../controllers/movieController");

router.get("/api/movies", async (req, res) => {
  const movies = await displayAllShows();
  res.json(movies);
});

module.exports = router;
