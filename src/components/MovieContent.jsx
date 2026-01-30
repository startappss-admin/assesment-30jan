import { useSelector } from "react-redux";
import {getMovieDetails} from "../services/api"
import { useEffect } from "react";
const MovieContent = () => {
//   const movieName = useSelector(state => state.searchTerm);
//   console.log(movieName);
//    useEffect(() => {
//     const loadMovie = async () => {
//       try {
//         const data = await getMovieDetails(movieName);
//         console.log(data);
//       } catch (error) {
//         console.error(error.message);
//       }
//     };

//     loadMovie();
//   }, [movieName]);
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center text-white">
      <h1 className="text-3xl mb-4">
        Welcome to Movie Database!
      </h1>
      <p className="text-zinc-300">
        Search for movies using the search bar above
      </p>
    </div>
  );
};

export default MovieContent;
