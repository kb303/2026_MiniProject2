import { useContext } from "react";
import NavBar from "./Components/NavBar";
import "bootstrap/dist/css/bootstrap.min.css";
import { MovieContext } from "./Contexts/MovieContext";
import Movies from "./Components/Movies";

function App() {
  const { movieList } = useContext(MovieContext);

  return (
    <>
      <NavBar />
      <Movies movies={movieList} />
    </>
  );
}

export default App;
