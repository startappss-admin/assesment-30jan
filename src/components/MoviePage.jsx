import MovieSearchBar from "./MovieSearchBar";
import MovieContent from "./MovieContent";

const MoviePage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-900">
      
      <div className="w-4/5 h-[80vh] bg-black border border-zinc-700 rounded-lg overflow-hidden flex flex-col">
        <MovieSearchBar />
        <MovieContent />
      </div>

    </div>
  );
};

export default MoviePage;
