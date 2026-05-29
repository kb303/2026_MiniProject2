import NavBar from "../Components/NavBar";
import { useContext, useEffect } from "react";
import { MovieContext } from "../Contexts/MovieContext";
import MovieCard from "../Components/MovieCard";

export default function WatchList() {
  const {
    genreList,
    selectedGenre,
    filterShowsByGenre,
    getWatchList,
    watchList,
    addToWatchList,
  } = useContext(MovieContext);

  useEffect(() => {
    getWatchList();
  }, []);

  return (
    <>
      <NavBar
        genres={genreList}
        selectedGenre={selectedGenre}
        onSelectGenre={filterShowsByGenre}
      />
      <div>
        <h1>My Watchlist</h1>
        {watchList.length === 0 ? (
          <p>Your watchlist is currently empty.</p>
        ) : (
          <div className="movie-grid">
            {watchList.map((movie) => (
              <MovieCard
                key={movie.id}
                title={movie.title}
                description={movie.description}
                imageUrl={movie.imageUrl}
                putInWatchList={() => addToWatchList(movie)}
              />
            ))}
          </div>
        )}

        {/*TODO: display the user's watchlist here*/}
      </div>
    </>
  );
}
