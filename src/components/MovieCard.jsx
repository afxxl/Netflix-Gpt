import { IMG_CDN_URL, PlaceHold_URL } from "../utils/constants";
import { useNavigate } from "react-router-dom";

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();
  if (!movie) return null;

  const imageUrl = movie.poster_path
    ? `${IMG_CDN_URL}${movie.poster_path}`
    : PlaceHold_URL;

  const handleMovieClick = () => {
    navigate(`/movie/${movie.id}`);
  };

  return (
    <div
      className="flex-shrink-0 w-36 md:w-48 cursor-pointer group"
      onClick={handleMovieClick}
    >
      <div className="relative overflow-hidden rounded">
        <img
          src={imageUrl}
          alt={movie.title || movie.name}
          className="w-full h-54 md:h-72 object-cover transition-transform duration-300 group-hover:scale-110"
          loading="lazy"
          onError={(e) => {
            e.target.src = PlaceHold_URL;
          }}
        />

        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="text-center text-white p-2">
            <h3 className="font-semibold text-sm md:text-base line-clamp-2 mb-2">
              {movie.title || movie.name}
            </h3>
            <div className="flex items-center justify-center space-x-2 text-xs">
              <span className="bg-green-600 px-1 rounded">HD</span>
              <span>⭐ {movie.vote_average?.toFixed(1)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
