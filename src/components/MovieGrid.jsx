import MovieCard from "./MovieCard";
import LoadingSkeleton from "./LoadingSkeleton";

export default function MovieGrid({ movies, loading = false }) {
  if (loading) {
    // Show a skeleton grid while movies are loading (match results per page)
    // Mark container busy for assistive tech
    return (
      <div className="skeleton-wrapper" aria-busy="true">
        <LoadingSkeleton count={10} />
      </div>
    );
  }

  return (
    <div className="movies-container">
      {movies.map((movie) => (
        <MovieCard key={movie.imdbID} movie={movie} />
      ))}
    </div>
  );
}
