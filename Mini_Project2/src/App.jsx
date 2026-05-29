import { useContext } from "react";
import NavBar from "./Components/NavBar";
import "bootstrap/dist/css/bootstrap.min.css";
import { MovieContext } from "./Contexts/MovieContext";
import Movies from "./Components/Movies";
import MoreMovieDetails from "./Components/MoreMovieDetails";

function App() {
  const {
    movieList,
    genreList,
    selectedGenre,
    filterShowsByGenre,
    reloadPage,
    seeMoreDetails,
    selectedMovie,
    clearSelectedMovie,
  } = useContext(MovieContext);

  return (
    <>
      <NavBar
        genres={genreList}
        selectedGenre={selectedGenre}
        onSelectGenre={filterShowsByGenre}
        reloadPage={reloadPage}
      />
      <Movies movies={movieList} onMoreDetails={seeMoreDetails} />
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

export default App;
