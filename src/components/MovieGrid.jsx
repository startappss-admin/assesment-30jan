import React from "react";
import { useSelector } from "react-redux";
import MovieCard from "./MovieCard";

export default function MovieGrid({ movies, onWatchlist, onFavorite }) {
  const { watchlist, favorites } = useSelector((state) => state.user);

  const isInWatchlist = (imdbID) => {
    return watchlist.includes(imdbID);
  };

  const isFavorite = (imdbID) => {
  return favorites.includes(imdbID);
  };

if (!movies || movies.length === 0) {
    return null;
  }

  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard
          key={movie.imdbID}
          movie={movie}
          onWatchlist={onWatchlist}
          onFavorite={onFavorite}
          isInWatchlist={isInWatchlist(movie.imdbID)}
          isFavorite={isFavorite(movie.imdbID)}
        />
      ))}
    </div>
  );
}