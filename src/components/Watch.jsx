import { useParams, useNavigate } from "react-router-dom";
import useMovieDetail from "../hooks/useMovieDetails";
import useMovieTrailer from "../hooks/useMovieTrailer";
import { useEffect, useState } from "react";

const Watch = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    movieDetail,
    loading: movieLoading,
    error: movieError,
  } = useMovieDetail(id);
  const { trailer, trailerLoading, trailerError, fetchMovieTrailer } =
    useMovieTrailer();

  const [showControls, setShowControls] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    if (id) {
      fetchMovieTrailer(id);
    }
  }, [id]);

  const hideControlsTimeout = useState(null)[0];
  const showControlsTemporarily = () => {
    setShowControls(true);
    clearTimeout(hideControlsTimeout);
    setTimeout(() => {
      setShowControls(false);
    }, 3000);
  };

  const loading = movieLoading || trailerLoading;
  const error = movieError || trailerError;

  if (loading) {
    return (
      <div className="h-screen bg-black flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
        <span className="text-white ml-3">Loading movie...</span>
      </div>
    );
  }

  if (error || !movieDetail) {
    return (
      <div className="h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-4xl mb-4">⚠️</div>
          <div className="text-white text-xl">Failed to load movie</div>
          <button
            onClick={() => navigate("/browse")}
            className="mt-4 bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700"
          >
            Back to Browse
          </button>
        </div>
      </div>
    );
  }

  if (!trailer) {
    return (
      <div className="h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="text-yellow-500 text-4xl mb-4">📹</div>
          <div className="text-white text-xl mb-4">No trailer available</div>
          <button
            onClick={() => navigate(`/movie/${id}`)}
            className="bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700"
          >
            Back to Movie Details
          </button>
        </div>
      </div>
    );
  }

  const toggleMute = () => {
    setIsMuted(!isMuted);
    // Reload iframe with new mute parameter
    const iframe = document.getElementById("youtube-player");
    if (iframe) {
      const currentSrc = iframe.src;
      const newSrc = currentSrc.replace(/mute=[01]/, `mute=${isMuted ? 0 : 1}`);
      iframe.src = newSrc;
    }
  };
  return (
    <div
      className="relative h-screen bg-black overflow-hidden cursor-none"
      onMouseMove={showControlsTemporarily}
      onMouseEnter={showControlsTemporarily}
    >
      <iframe
        id="youtube-player"
        className="w-full h-full"
        src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1&mute=${isMuted ? 1 : 0}&controls=0&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1&loop=1&playlist=${trailer.key}`}
        title={movieDetail.title}
        allow="autoplay; encrypted-media"
        allowFullScreen
        frameBorder="0"
      />

      <div
        className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/50 transition-opacity duration-300 ${
          showControls ? "opacity-100" : "opacity-0"
        } cursor-default`}
        onMouseMove={(e) => e.stopPropagation()}
      >
        <div className="absolute top-0 left-0 right-0 p-4 md:p-6 flex items-center justify-between">
          <button
            onClick={() => navigate(`/movie/${id}`)}
            className="text-white hover:text-gray-300 transition-colors flex items-center space-x-2 bg-black/50 rounded-lg px-3 py-2"
          >
            <svg
              className="w-5 h-5 md:w-6 md:h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            <span className="text-sm md:text-lg font-medium">Back</span>
          </button>

          <h1 className="text-white text-lg md:text-2xl font-bold truncate max-w-md text-center">
            {movieDetail.title} - Trailer
          </h1>

          <div className="flex items-center space-x-2 md:space-x-4">
            <button
              onClick={toggleMute}
              className="text-white hover:text-gray-300 transition-colors bg-black/50 rounded-lg p-2"
              title={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted ? (
                <svg
                  className="w-5 h-5 md:w-6 md:h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2"
                  />
                </svg>
              ) : (
                <svg
                  className="w-5 h-5 md:w-6 md:h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"
                  />
                </svg>
              )}
            </button>

            <button
              onClick={() => {
                if (document.fullscreenElement) {
                  document.exitFullscreen();
                } else {
                  document.documentElement.requestFullscreen();
                }
              }}
              className="text-white hover:text-gray-300 transition-colors bg-black/50 rounded-lg p-2"
              title="Fullscreen"
            >
              <svg
                className="w-5 h-5 md:w-6 md:h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
                />
              </svg>
            </button>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
          <div className="max-w-4xl">
            <div className="text-white text-lg md:text-xl font-semibold mb-2">
              {movieDetail.title}
            </div>
            <p className="text-gray-300 text-sm md:text-base mb-4">
              {movieDetail.overview?.substring(0, 200)}...
            </p>

            <div className="flex items-center space-x-4 text-sm">
              <span className="text-green-400 font-semibold">
                ⭐ {movieDetail.vote_average?.toFixed(1)}
              </span>
              <span className="text-gray-300">
                {new Date(movieDetail.release_date).getFullYear()}
              </span>
              {movieDetail.genres && (
                <span className="text-gray-300">
                  {movieDetail.genres[0]?.name}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Watch;
