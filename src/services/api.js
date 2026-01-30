const API_BASE_URL = "http://www.omdbapi.com/";
const API_KEY = "5ec6f7eb";


export async function searchMovies(searchText, pageNumber = 1) {
  try {
    const url = `${API_BASE_URL}?apikey=${API_KEY}&s=${searchText}&page=${pageNumber}`;

  const response = await fetch(url);

    const data = await response.json();

 if (data.Response === "True") {

      return {
       success: true,

        movies: data.Search,
        totalResults: data.totalResults,
      };
    } else {

      return {
        success: false,

        error: data.Error,
      };
    }
  } catch (error) {
    console.error("Searching movieeeesss", error);

    return {
      success: false,
      error: "Something went wrong please try again",

    };
  }
}

export async function getMovieDetails(movieId) {

  try {
    const url = `${API_BASE_URL}?apikey=${API_KEY}&i=${movieId}&plot=full`;


    const response = await fetch(url);

    const data = await response.json();

    if (data.Response === "True") {
      return {
        success: true,

        movie: data,
      };
    } else {
      return {
        success: false,
    error: data.Error,
      };
    }
  } catch (error) {
    console.error("Searching movieeeesss", error);
    return {
      success: false,
      error: "Something went wrong please try again",
    };
  }
}
