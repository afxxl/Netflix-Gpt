import { useNavigate } from "react-router-dom";
import { useMovieContext } from "../utils/MovieContext";

const VideoTitle = ({ title, overview }) => {
  const navigate = useNavigate();
  const { nowPlaying } = useMovieContext();
  return (
    <div className="absolute top-0 left-0 w-full h-screen sm:h-[56.25vw] max-h-[800px] flex items-center z-20">
      <div className="w-full px-4 sm:px-6 md:px-12 lg:px-16 xl:px-24 pt-20 sm:pt-24 md:pt-0">
        <div className="max-w-2xl lg:max-w-3xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-3 sm:mb-4 md:mb-6 leading-tight drop-shadow-2xl">
            {title}
          </h1>

          <p className="hidden sm:block text-sm md:text-base lg:text-lg xl:text-xl text-white/90 mb-6 md:mb-8 leading-relaxed max-w-lg lg:max-w-xl drop-shadow-lg line-clamp-3">
            {overview}
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
            <button
              className="group flex items-center justify-center space-x-2 sm:space-x-3 bg-white hover:bg-white/90 text-black py-2 sm:py-3 md:py-4 px-6 sm:px-8 md:px-12 text-sm sm:text-base md:text-lg lg:text-xl font-bold rounded hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl min-w-[120px] sm:min-w-[140px]"
              onClick={() => navigate(`/watch/${nowPlaying.mainMovie?.id}`)}
            >
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 fill-current group-hover:scale-110 transition-transform duration-200"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
              <span>Play</span>
            </button>

            <button className="group flex items-center justify-center space-x-2 sm:space-x-3 bg-gray-600/70 hover:bg-gray-600/90 backdrop-blur-sm text-white py-2 sm:py-3 md:py-4 px-6 sm:px-8 md:px-12 text-sm sm:text-base md:text-lg lg:text-xl font-bold rounded hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl min-w-[120px] sm:min-w-[160px]">
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 fill-current group-hover:scale-110 transition-transform duration-200"
                viewBox="0 0 24 24"
              >
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
              </svg>
              <span className="hidden sm:inline">More Info</span>
              <span className="sm:hidden">Info</span>
            </button>
          </div>

          <div className="flex items-center space-x-4 mt-4 sm:hidden text-white/80">
            <span className="text-green-400 font-semibold">HD</span>
            <span className="border border-white/40 px-2 py-1 text-xs rounded">
              13+
            </span>
            <span className="text-sm">2024</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoTitle;
