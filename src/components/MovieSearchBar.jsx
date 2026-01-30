import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setSearchTerm } from "../store/slices/filtersSlice";
import { getMovieDetails } from "../services/api";

const MovieSearchBar = () => {
  const [name, setName] = useState("");
  const [MovieDetails, setMovieDetails] = useState({});
  const dispatch = useDispatch();

  const movieName = useSelector((state) => state.filters.searchTerm);

  const formHandler = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    dispatch(setSearchTerm(name));
    setName("");
  };

  useEffect(() => {
    if (!movieName) return;

    const loadMovie = async () => {
      try {
        const data = await getMovieDetails(movieName);
        setMovieDetails(data);
        console.log(data);
      } catch (error) {
        setMovieDetails({notFound : "movie not found"});
        console.error(error.message);
      }
    };

    loadMovie();
  }, [movieName]);
  return (
  <>
    <div className="flex items-center justify-between px-6 py-4 bg-zinc-800 border-b border-zinc-700">
      <div className="text-white text-lg">MovieDB</div>

      <form onSubmit={formHandler}>
        <input
          type="text"
          placeholder="Search movies..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-72 px-4 py-2 bg-zinc-900 border border-zinc-600 rounded text-white outline-none"
        />
        <button type="submit" className="ml-2 text-white">
          Search
        </button>
      </form>

      <div className="flex gap-3">
        <button className="px-4 py-2 bg-red-500 text-white rounded-full text-sm">
          filter
        </button>
        <button className="px-4 py-2 bg-red-500 text-white rounded-full text-sm">
          filter
        </button>
      </div>
    </div>
    {
        MovieDetails?.notFound && (
            <div>movie not found</div>
        )
    }
    {MovieDetails?.Title && (
      <div className="mt-6 px-6 text-white">
        <h2 className="text-2xl font-bold mb-2">
          {MovieDetails.Title}
        </h2>

        <p className="text-sm text-zinc-300">
          <span className="font-semibold">Actors:</span>{" "}
          {MovieDetails.Actors}
        </p>
      </div>
    )}
  </>
);

};

export default MovieSearchBar;

