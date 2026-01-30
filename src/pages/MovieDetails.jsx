import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { fetchMovieDetails } from "../store/slices/moviesSlice";
import { addToWatchlist, removeFromWatchlist, toggleFavorite } from "../store/slices/userSlice";
import { getPosterUrl, formatRuntime } from "../utils/helpers";
import LoadingSkeleton from "../components/LoadingSkeleton";
import ErrorMessage from "../components/ErrorMessage";
import "./MovieDetails.css";
import { MdOutlineDownloading } from "react-icons/md";
import { CiSquarePlus } from "react-icons/ci";
import { FaGrinHearts } from "react-icons/fa";
import { MdBookmarkAdded } from "react-icons/md";
import { FaStar } from "react-icons/fa";
import "./MovieDetails.css";

export default function MovieDetails() {
  const { imdbID } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { movieDetails, loading, error } = useSelector((state) => state.movies);

  const { watchlist, favorites } = useSelector((state) => state.user);


  useEffect(() => {
    if (imdbID) {
      dispatch(fetchMovieDetails(imdbID));
    }
  }, [imdbID, dispatch]);

 
  const isInWatchlist  = watchlist.includes(imdbID);

  const isFavorite = favorites.includes(imdbID);


  const handleBack = () => {
    navigate(-1);
  };


  const handleWatchlist = () => {

    if (isInWatchlist) {
      dispatch(removeFromWatchlist(imdbID));
    } else {
      dispatch(addToWatchlist(imdbID));
    }
  };


  const handleFavorite = () => {

    dispatch(toggleFavorite(imdbID));
  };

  const handleRetry = () => {
    dispatch(fetchMovieDetails(imdbID));
  };


  if (loading) {
    return (
      <div className="movie-details">
        <div className="details-loading">
          <div className="loading-spinner"><MdOutlineDownloading /></div>
          <p>Loading movie details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="movie-details">
        <ErrorMessage message={error} onRetry={handleRetry} />
      </div>
    );
  }


  if (!movieDetails || !movieDetails.Title) {
    return (
      <div className="movie-details">
        <div className="no-details">
          <p> details  not found</p>
          <button onClick={handleBack} className="back-button">
            ← Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="movie-details">
   
      <button onClick={handleBack} className="back-button">
        ← Back to results
      </button>

      <div className="details-container">
        <div className="details-poster">
          <img 
            src={getPosterUrl(movieDetails.Poster)} 
            alt={movieDetails.Title}
          />
        </div>

   
        <div className="details-info">
 
          <h1 className="details-title">{movieDetails.Title}</h1>


          <div className="details-meta">
            <span className="meta-item">{movieDetails.Year}</span>
            <span className="meta-divider">•</span>
            <span className="meta-item">{movieDetails.Rated}</span>
            <span className="meta-divider">•</span>
            <span className="meta-item">{formatRuntime(movieDetails.Runtime)}</span>
          </div>


          <div className="details-genre">
            {movieDetails.Genre}
          </div>

    
          <div className="details-actions">
            <button 
              className={`action-btn watchlist-btn ${isInWatchlist ? 'active' : ''}`}
              onClick={handleWatchlist}
            >
              {isInWatchlist ? '✓ In Watchlist' : '<CiSquarePlus />Add to Watchlist'}
            </button>
            <button 
              className={`action-btn favorite-btn ${isFavorite ? 'active' : ''}`}
              onClick={handleFavorite}
            >
              {isFavorite ? '<FaGrinHearts /> Favorite' : '<MdBookmarkAdded /> Add to Favorites'}
            </button>
          </div>

          {/* Plot */}
          <div className="details-section">
            <h3 className="section-title">Plot</h3>
            <p className="section-content">{movieDetails.Plot}</p>
          </div>

          {/* Director */}
          {movieDetails.Director && movieDetails.Director !== "N/A" && (
            <div className="details-section">
              <h3 className="section-title">Director</h3>
              <p className="section-content">{movieDetails.Director}</p>
            </div>
          )}

       
          {movieDetails.Actors && movieDetails.Actors !== "N/A" && (
            <div className="details-section">
              <h3 className="section-title">Cast</h3>
              <p className="section-content">{movieDetails.Actors}</p>
            </div>
          )}

         
          {movieDetails.imdbRating && movieDetails.imdbRating !== "N/A" && (
            <div className="details-section">
              <h3 className="section-title">IMDb Rating</h3>
              <div className="rating-display">
                <span className="rating-score"><FaStar /> {movieDetails.imdbRating}</span>
                <span className="rating-votes">({movieDetails.imdbVotes} votes)</span>
              </div>
            </div>
          )}

    
          {movieDetails.BoxOffice && movieDetails.BoxOffice !== "N/A" && (
            <div className="details-section">
              <h3 className="section-title">Box Office</h3>
              <p className="section-content">{movieDetails.BoxOffice}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}