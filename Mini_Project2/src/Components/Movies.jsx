import MovieCard from "./MovieCard";

export default function Movies({ movies, onMoreDetails, putInWatchList }) {
  return (
    <div className="d-flex flex-wrap justify-content-center">
      {/*xTODO: remove html tags from movie description*/}
      {movies.map((movie, index) => (
        <MovieCard
          key={movie.id ?? movie._id ?? movie.key ?? index}
          title={movie.title}
          description={movie.description}
          imageUrl={movie.imageUrl}
          onMoreDetails={() => {
            onMoreDetails(movie.id);
          }}
          putInWatchList={() => putInWatchList(movie)}
        />
      ))}
    </div>
  );
}
