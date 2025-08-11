import { useParams, useNavigate } from "react-router-dom";
import { useWatchlist } from "../utils/WatchlistContext";
import useMovieDetail from "../hooks/useMovieDetails.jsx";
import Header from "./Header";
import { IMG_CDN_URL } from "../utils/constants";
import Footer from "./Footer.jsx";

const MovieDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { movieDetail, loading, error } = useMovieDetail(id);
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();

  console.log(movieDetail);

  if (loading) {
    return (
      <div className="min-h-screen bg-black">
        <Header />
        <div className="h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
          <span className="text-white ml-3">Loading movie details...</span>
        </div>
      </div>
    );
  }

  if (error || !movieDetail) {
    return (
      <div className="min-h-screen bg-black">
        <Header />
        <div className="h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="text-red-500 text-4xl mb-4">⚠️</div>
            <div className="text-white text-xl">
              Failed to load movie details
            </div>
            <button
              onClick={() => navigate("/browse")}
              className="mt-4 bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700"
            >
              Back to Browse
            </button>
          </div>
        </div>
      </div>
    );
  }

  const inWatchlist = isInWatchlist(parseInt(id));

  const handleWatchlistToggle = () => {
    if (inWatchlist) {
      removeFromWatchlist(parseInt(id));
    } else {
      addToWatchlist({
        id: movieDetail.id,
        title: movieDetail.title,
        poster_path: movieDetail.poster_path,
        vote_average: movieDetail.vote_average,
        overview: movieDetail.overview,
      });
    }
  };

  return (
    <div className="min-h-screen bg-black">
      <Header />

      {/* Movie Hero Section */}
      <div className="relative pt-16">
        {/* Backdrop Image */}
        <div className="relative h-[70vh] overflow-hidden">
          <img
            src={`${IMG_CDN_URL}${movieDetail.backdrop_path}`}
            alt={movieDetail.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
        </div>

        {/* Movie Info Overlay */}
        <div className="absolute inset-0 flex items-end">
          <div className="p-6 md:p-12 lg:p-16 max-w-4xl">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
              {movieDetail.title}
            </h1>

            <div className="flex items-center space-x-4 mb-6">
              <span className="text-green-400 font-semibold">
                ⭐ {movieDetail.vote_average?.toFixed(1)}
              </span>
              <span className="text-gray-300">{movieDetail.runtime} min</span>
              <span className="text-gray-300">
                {new Date(movieDetail.release_date).getFullYear()}
              </span>
            </div>

            <p className="text-white/90 text-lg mb-8 max-w-2xl leading-relaxed">
              {movieDetail.overview}
            </p>

            <div className="flex space-x-4">
              <button
                className="bg-white text-black px-8 py-3 rounded font-semibold hover:bg-gray-200 transition-colors flex items-center space-x-2"
                onClick={() => navigate(`/watch/${id}`)}
              >
                <span>▶️</span>
                <span>Play</span>
              </button>

              <button
                onClick={handleWatchlistToggle}
                className={`px-8 py-3 rounded font-semibold transition-colors flex items-center space-x-2 ${
                  inWatchlist
                    ? "bg-red-600 text-white hover:bg-red-700"
                    : "bg-gray-600 text-white hover:bg-gray-700"
                }`}
              >
                <span>{inWatchlist ? "❤️" : "🤍"}</span>
                <span>
                  {inWatchlist ? "Remove from Watchlist" : "Add to Watchlist"}
                </span>
              </button>

              <button
                onClick={() => navigate("/browse")}
                className="bg-gray-700 text-white px-6 py-3 rounded font-semibold hover:bg-gray-600 transition-colors"
              >
                ← Back
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Movie Details Section */}
      <div className="px-6 md:px-12 lg:px-16 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Poster */}
          <div>
            <img
              src={`${IMG_CDN_URL}${movieDetail.poster_path}`}
              alt={movieDetail.title}
              className="w-full rounded-lg shadow-xl"
            />
          </div>

          {/* Details */}
          <div className="md:col-span-2 text-white space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-3">Genres</h3>
              <div className="flex flex-wrap gap-2">
                {movieDetail.genres?.map((genre) => (
                  <span
                    key={genre.id}
                    className="bg-red-600 px-3 py-1 rounded text-sm"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3">Release Date</h3>
              <p className="text-gray-300">{movieDetail.release_date}</p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3">
                Production Companies
              </h3>
              <div className="space-y-2">
                {movieDetail.production_companies
                  ?.slice(0, 3)
                  .map((company) => (
                    <p key={company.id} className="text-gray-300">
                      {company.name}
                    </p>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default MovieDetail;
