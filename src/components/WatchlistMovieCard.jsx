import { IMG_CDN_URL, PlaceHold_URL } from "../utils/constants";
import { useNavigate } from "react-router-dom";
import { useWatchlist } from "../utils/WatchlistContext";

const WatchlistMovieCard = ({ movie }) => {
  const navigate = useNavigate();

  const { removeFromWatchlist } = useWatchlist();

  if (!movie) return null;
  const imageUrl = movie.poster_path
    ? `${IMG_CDN_URL}${movie.poster_path}`
    : PlaceHold_URL;

  const handleMovieClick = () => {
    navigate(`/movie/${movie.id}`);
  };
  const handleRemoveClick = (e) => {
    e.stopPropagation();
    removeFromWatchlist(movie.id);
  };

  const handlePlayClick = (e) => {
    e.stopPropagation();
    navigate(`/watch/${movie.id}`);
  };

  return (
    <div className="group relative cursor-pointer">
      <div
        className="relative overflow-hidden rounded-lg bg-gray-900"
        onClick={handleMovieClick}
      >
        <img
          src={imageUrl}
          alt={movie.title || movie.name}
          className="w-full aspect-[2/3] object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
          onError={(e) => {
            e.target.src = PlaceHold_URL;
          }}
        />

        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center">
          <div className="flex items-center space-x-2 mb-4">
            <button
              onClick={handlePlayClick}
              className="bg-white text-black rounded-full p-2 hover:bg-gray-200 transition-colors"
              title="Play"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>

            <button
              onClick={handleRemoveClick}
              className="bg-red-600 text-white rounded-full p-2 hover:bg-red-700 transition-colors"
              title="Remove from Watchlist"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </button>
          </div>

          <div className="text-center text-white px-3">
            <h3 className="font-semibold text-sm mb-2 line-clamp-2">
              {movie.title || movie.name}
            </h3>
            <div className="flex items-center justify-center space-x-2 text-xs text-gray-300">
              <span>⭐ {movie.vote_average?.toFixed(1)}</span>
            </div>
          </div>
        </div>

        <button
          onClick={handleRemoveClick}
          className="absolute top-2 right-2 bg-red-600 text-white rounded-full p-1 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity"
          title="Remove from Watchlist"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      <div className="mt-2 px-1">
        <h3 className="text-white text-sm font-medium truncate">
          {movie.title || movie.name}
        </h3>
        <p className="text-gray-400 text-xs">
          {movie.vote_average
            ? `⭐ ${movie.vote_average.toFixed(1)}`
            : "Not rated"}
        </p>
      </div>
    </div>
  );
};

export default WatchlistMovieCard;
