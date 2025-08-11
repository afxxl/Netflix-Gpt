import { useMovieContext } from "../utils/MovieContext";

const VideoBackground = () => {
  const { nowPlaying } = useMovieContext();
  const { mainMovieTrailer, loading } = nowPlaying;

  if (loading || !mainMovieTrailer) {
    return (
      <div className="w-full h-screen sm:h-[56.25vw] max-h-[800px] bg-gradient-to-r from-gray-900 via-black to-gray-900 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-red-600/30 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-red-800/20 rounded-full blur-2xl animate-pulse delay-700"></div>
        </div>

        <div className="relative z-10 flex items-center space-x-3">
          <div className="animate-spin rounded-full h-6 w-6 sm:h-8 sm:w-8 border-b-2 border-red-600"></div>
          <div className="text-white text-base sm:text-xl">
            Loading trailer...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-screen sm:h-[56.25vw] max-h-[800px] overflow-hidden">
      <iframe
        className="absolute top-0 left-0 w-full h-full object-cover scale-125"
        src={`https://www.youtube.com/embed/${mainMovieTrailer.key}?autoplay=1&mute=1&controls=0&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1&loop=1&playlist=${mainMovieTrailer.key}&start=0`}
        title="Background Trailer"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        loading="lazy"
      />

      <div className="absolute inset-0 bg-black/30 bg-gradient-to-r from-black/60 via-transparent to-black/20"></div>

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40"></div>
    </div>
  );
};

export default VideoBackground;
