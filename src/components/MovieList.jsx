import MovieCard from "./MovieCard";

const MovieList = ({ title, movies, loading }) => {
  if (loading) {
    return (
      <div className="mb-8">
        <h2 className="text-white text-xl md:text-2xl font-bold mb-4 px-4 md:px-0">
          {title}
        </h2>
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-red-600"></div>
          <span className="text-white ml-2">
            Loading {title.toLowerCase()}...
          </span>
        </div>
      </div>
    );
  }

  if (!movies || movies.length === 0) {
    return null;
  }

  return (
    <div className="mb-8">
      <h2 className="text-white text-xl md:text-2xl font-bold mb-4 px-4 md:px-0">
        {title}
      </h2>

      <div className="relative">
        <div className="flex overflow-x-scroll scrollbar-hide space-x-2 md:space-x-4 px-4 md:px-0 pb-4">
          {movies?.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default MovieList;
