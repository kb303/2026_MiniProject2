const express = require("express");
const router = express.Router();

const {
  displayAllShows,
  getGenres,
  filteredShows,
} = require("../controllers/movieController");

router.get("/api/movies", async (req, res) => {
  const movies = await displayAllShows();
  res.json(movies);
});

router.get("/api/genres", async (req, res) => {
  const genres = await getGenres();
  res.json(genres);
});

router.get("/api/movies/filter", async (req, res) => {
  const { genre, searchTerm } = req.query;
  const filteredMovies = await filteredShows(genre, searchTerm);
  res.json(filteredMovies);
});

module.exports = router;
