//retrieve movie data from api
const data = fetch("https://api.tvmaze.com/shows").then((response) =>
  response.json().then((json) => {
    return json;
  }),
);

let currentSearch = "";

const displayAllShows = async () => {
  const shows = await data;
  return shows
    .map((show) => {
      const year = dateFormat(show.premiered);
      if (year === null) return null;
      return {
        id: show.id,
        title: show.name,
        description: show.summary,
        imageUrl: show.image?.medium || "",
      };
    })
    .filter(Boolean);
};

const filteredShows = (year, genre, searchTerm = "") => {
  return data.then((shows) => {
    return shows.filter((show) => {
      const showYear = dateFormat(show.premiered);
      const showGenres = show.genres || [];

      // Year matching
      const yearMatch =
        year === "Release Year" ||
        (showYear !== null && showYear === parseInt(year));

      // Genre matching
      const genreMatch = genre === "Themes" || showGenres.includes(genre);

      // Search matching
      const searchMatch =
        searchTerm === "" ||
        show.name.toLowerCase().includes(searchTerm.toLowerCase());

      return yearMatch && genreMatch && searchMatch;
    });
  });
};

function dateFormat(dateString) {
  if (!dateString) return null;
  const date = new Date(dateString);
  const year = date.getFullYear();
  return isNaN(year) ? null : year;
}

module.exports = {
  filteredShows,
  displayAllShows,
};
