import { useMovies } from "../utils/MovieContext.jsx";
import VideoBackground from "./VideoBackground.jsx";
import VideoTitle from "./VideoTitle.jsx";

const MainContainer = () => {
  const { nowPlaying } = useMovies();

  if (nowPlaying.loading) {
    return (
      <div className="h-screen bg-black flex items-center justify-center">
        <div className="flex items-center space-x-3">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
          <div className="text-white text-lg sm:text-xl">
            Loading amazing content...
          </div>
        </div>
      </div>
    );
  }

  if (
    nowPlaying.error ||
    !nowPlaying.movies ||
    nowPlaying.movies.length === 0
  ) {
    return (
      <div className="h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-4xl mb-4">⚠️</div>
          <div className="text-white text-xl">Unable to load content</div>
          <div className="text-gray-400 text-sm mt-2">
            Please try again later
          </div>
        </div>
      </div>
    );
  }

  const mainMovie = nowPlaying.movies[0];
  const { title, overview } = mainMovie;

  return (
    <div className="relative w-full">
      <VideoTitle title={title} overview={overview} />
      <VideoBackground />
      {/* Fade overlay at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black via-black/50 to-transparent z-10"></div>
    </div>
  );
};

export default MainContainer;
