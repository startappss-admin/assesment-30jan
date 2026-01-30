import React from "react";
import { useSelector, useDispatch } from "react-redux";
import MovieGrid from "../components/MovieGrid";
import LoadingSkeleton from "../components/LoadingSkeleton";
import ErrorMessage from "../components/ErrorMessage";
import { addToWatchlist, removeFromWatchlist, toggleFavorite } from "../store/slices/userSlice";
import { fetchMovies } from "../store/slices/moviesSlice";

export default function SearchResults() {
  const dispatch = useDispatch();
  
  const { searchResults, loading, error, totalResults } = useSelector(
    (state) => state.movies
  );
  const { watchlist } = useSelector((state) => state.user);

  const handleWatchlist = (imdbID) => {
    if (watchlist.includes(imdbID)) {
      dispatch(removeFromWatchlist(imdbID));
    } else {
      dispatch(addToWatchlist(imdbID));
    }
  };

  const handleFavorite = (imdbID) => {
    dispatch(toggleFavorite(imdbID));
  };

  const handleRetry = () => {
    dispatch(fetchMovies({ searchTerm: "HeraPheri", page: 1 }));
  };

  if (loading) {
    return (
      <div className="search-results">
        <LoadingSkeleton count={8} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="search-results">
        <ErrorMessage message={error} onRetry={handleRetry} />
      </div>
    );
  }

  if (!searchResults || searchResults.length === 0) {
    return (
      <div className="search-results">
        <div className="no-results">
          <div className="no-results-icon"></div>
          <h2>No results found</h2>
          <p>Try searching for a different movie or TV series</p>
        </div>
      </div>
    );
  }

  return (
    <div className="search-results">
      <div className="results-header">
        <h2>Search Results</h2>
        <p className="results-count">
          Found {totalResults} {totalResults === 1 ? 'result' : 'results'}
        </p>
      </div>

      <MovieGrid 
        movies={searchResults}
        onWatchlist={handleWatchlist}
        onFavorite={handleFavorite}
      />
    </div>
  );
}