import React from "react";
import { useNavigate } from "react-router-dom";
import { getPosterUrl } from "../utils/helpers";
import { FaGrinHearts } from "react-icons/fa";
import { MdNotInterested } from "react-icons/md";
import { FaMinus } from "react-icons/fa6";
import { FaPlusCircle } from "react-icons/fa";

export default function MovieCard({ movie, onWatchlist, onFavorite, isInWatchlist, isFavorite }) {
  const navigate = useNavigate();


  const handleCardClick = () => {

    navigate('/movie/${movie.imdbID}');
  };

  const handleWatchlistClick = (e) => {
    e.stopPropagation();
    onWatchlist(movie.imdbID);
  };

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    onFavorite(movie.imdbID);
  };

  return (
    <div className="movie-card" onClick={handleCardClick}>
      <div className="movie-card-poster">
        <img 
     src={getPosterUrl(movie.Poster)} 
          alt={movie.Title}
          loading="lazy"
        />
      </div>

      <div className="movie-card-info">
        <h3 className="movie-card-title">{movie.Title}</h3>
        <div className="movie-card-meta">
          <span className="movie-year">{movie.Year}</span>
          <span className="movie-type">{movie.Type}</span>
        </div>

        <div className="movie-card-actions">
          <button 
            className={`action-btn favorite-btn ${isFavorite ? 'active' : ''}`}
            onClick={handleFavoriteClick}
            aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          >
            {isFavorite ? '<FaGrinHearts />' : '<MdNotInterested />'}
          </button>
          <button 
            className={`action-btn watchlist-btn ${isInWatchlist ? 'active' : ''}`}
            onClick={handleWatchlistClick}
            aria-label={isInWatchlist ? "Remove from watchlist" : "Add to watchlist"}
          >
            {isInWatchlist ? '<FaMinus />' : '<FaPlusCircle />'}
          </button>
        </div>
      </div>
    </div>
  );
}