import NavBar from "../Components/NavBar";
import Movies from "../Components/Movies";
import MoreMovieDetails from "../Components/MoreMovieDetails";
import { useContext } from "react";
import { MovieContext } from "../Contexts/MovieContext";

export default function HomePage() {
  const {
    genreList,
    selectedGenre,
    filterShowsByGenre,
    movieList,
    seeMoreDetails,
    selectedMovie,
    clearSelectedMovie,
    addToWatchList,
  } = useContext(MovieContext);

  return (
    <>
      <NavBar
        genres={genreList}
        selectedGenre={selectedGenre}
        onSelectGenre={filterShowsByGenre}
      />
      <Movies
        movies={movieList}
        onMoreDetails={seeMoreDetails}
        putInWatchList={addToWatchList}
      />
      {selectedMovie && (
        <MoreMovieDetails
          title={selectedMovie.title}
          description={selectedMovie.description}
          imageUrl={selectedMovie.imageUrl}
          onClose={clearSelectedMovie}
        />
      )}
    </>
  );
}
