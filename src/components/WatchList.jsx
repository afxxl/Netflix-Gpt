import { useWatchlist } from "../utils/WatchlistContext";
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import WatchlistMovieCard from "./WatchlistMovieCard";
import Footer from "./Footer";

const Watchlist = () => {
  const { watchList: watchlist } = useWatchlist();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black">
      <Header />

      <div className="pt-20 px-4 sm:px-6 md:px-12 lg:px-16">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl md:text-4xl font-bold text-white mb-2">
                My List
              </h1>
              <p className="text-gray-400 text-sm md:text-base">
                {watchlist.length === 0
                  ? "Your watchlist is empty"
                  : `${watchlist.length} ${watchlist.length === 1 ? "movie" : "movies"} in your list`}
              </p>
            </div>

            <button
              onClick={() => navigate("/browse")}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded font-medium transition-colors"
            >
              Browse Movies
            </button>
          </div>
        </div>

        {watchlist.length === 0 ? (
          <div className="text-center py-20">
            <div className="mb-6">
              <svg
                className="w-24 h-24 mx-auto text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                />
              </svg>
            </div>

            <h2 className="text-white text-2xl font-semibold mb-4">
              Your list is empty
            </h2>
            <p className="text-gray-400 text-lg mb-8 max-w-md mx-auto">
              Browse our extensive library and add movies to your list for easy
              access later.
            </p>

            <button
              onClick={() => navigate("/browse")}
              className="bg-white text-black px-8 py-3 rounded font-bold text-lg hover:bg-gray-200 transition-colors"
            >
              Start Browsing
            </button>
          </div>
        ) : (
          <>
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <span className="text-gray-400 text-sm">Sort by:</span>
                <select className="bg-gray-800 text-white border border-gray-700 rounded px-3 py-1 text-sm">
                  <option>Recently Added</option>
                  <option>Title A-Z</option>
                  <option>Title Z-A</option>
                  <option>Rating High-Low</option>
                  <option>Rating Low-High</option>
                </select>
              </div>

              <div className="flex items-center space-x-2">
                <span className="text-gray-400 text-sm">View:</span>
                <button className="text-white bg-gray-800 p-2 rounded">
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
                      d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                    />
                  </svg>
                </button>
                <button className="text-gray-600 p-2">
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
                      d="M4 6h16M4 10h16M4 14h16M4 18h16"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
              {watchlist.map((movie) => (
                <WatchlistMovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Watchlist;
