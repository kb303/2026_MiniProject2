import { useState } from "react";
import MovieCard from "./Components/MovieCard";
import NavBar from "./Components/NavBar";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <>
      <NavBar />
      <MovieCard
        title="The Shawshank Redemption"
        description="Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency."
        imageUrl="https://m.media-amazon.com/images/I/51NiGlapXlL._AC_.jpg"
      />
    </>
  );
}

export default App;
