import React, { useEffect } from "react";
// export const getMovieDetails = async (imdbID) => {
//   const response = await fetch(
//     `${BASE_URL}?apikey=${API_KEY}&i=${imdbID}&plot=full`,
//   );
//   const data = await response.json();

//   if (data.Response === "False") {
//     throw new Error(data.Error);
//   }

//   return data;
// };
export default function Home() {
  // src/services/api.js
  const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
  const BASE_URL = "http://www.omdbapi.com/";
  // TODO: Implement home page (instructions or trending)
  const imdbID = "tt3896198";
  useEffect(async () =>{
    const response = await fetch(
      `${BASE_URL}?apikey=${API_KEY}&i=${imdbID}&plot=full`,
    );
    const data = await response.json();

    if (data.Response === "False") {
      throw new Error(data.Error);
    }

    console.log(data);
  }, []);

  return <div>Home</div>
}