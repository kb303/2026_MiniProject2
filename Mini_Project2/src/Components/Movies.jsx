import MovieCard from "./MovieCard";

export default function Movies({ movies, onMoreDetails }) {
  return (
    <div className="d-flex flex-wrap justify-content-center">
      {/*TODO: remove html tags from movie description*/}
      {movies.map((movie, index) => (
        <MovieCard
          key={movie.id ?? movie._id ?? movie.key ?? index}
          title={movie.title}
          description={movie.description}
          imageUrl={movie.imageUrl}
          onMoreDetails={() => {
            onMoreDetails(movie.id);
          }}
        />
      ))}
    </div>
  );
}
