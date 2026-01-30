// import { API_BASE_URL, API_KEY } from "../utils/constants";

/**
 * Search movies by title
 * @param {string} searchTerm - Movie title to search
 * @param {number} page - Page number (default: 1)
 * @param {string} type - Movie type filter (default: '')
 * @param {string} year - Year filter (default: '')
 * @returns {Promise<Object>} Search results
 */
export const searchMovies = async (
  searchTerm,
  page = 1,
  type = "",
  year = "",
) => {
  // TODO: Implement API call
  // Build URL with query parameters
  // Handle response
  // Throw error if Response is "False"
  throw new Error("searchMovies not implemented");
};

/**
 * Get movie details by IMDb ID
 * @param {string} imdbID - IMDb ID of the movie
 * @returns {Promise<Object>} Movie details
 */
const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = "http://www.omdbapi.com/";

export const getMovieDetails = async (movietitle) => {
  const response = await fetch(
  `${BASE_URL}?apikey=${API_KEY}&t=${movietitle}&plot=full`
  );

  if (!response.ok) {
  throw new Error("Network response was not ok");
  }

  const data = await response.json();

  if (data.Response === "False") {
  throw new Error(data.Error);
  }

  return data;
};

