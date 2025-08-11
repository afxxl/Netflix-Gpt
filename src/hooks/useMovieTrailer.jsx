import { API_OPTIONS } from "../utils/constants";
import { useState } from "react";

const useMovieTrailer = () => {
  const [trailer, setTrailer] = useState(null);
  const [trailerLoading, setTrailerLoading] = useState(false);
  const [trailerError, setTrailerError] = useState(null);

  const fetchMovieTrailer = async (movieId) => {
    if (!movieId) {
      setTrailer(null);
      return;
    }
    try {
      setTrailerLoading(true);
      setTrailerError(null);
      const response = await fetch(
        `https://api.themoviedb.org/3/movie/${movieId}/videos?language=en-US`,
        API_OPTIONS,
      );

      const data = await response.json();

      const filterData = data.results.filter(
        (video) => video.type === "Trailer",
      );

      const selectedTrailer = filterData.length
        ? filterData[0]
        : data.results[0];

      setTrailer(selectedTrailer);
      return selectedTrailer;
    } catch (error) {
      console.log("Failed to fetch trailer:", error);
      setTrailerError(error.message);
      setTrailer(null);
      return null;
    } finally {
      setTrailerLoading(false);
    }
  };

  const clearTrailer = () => {
    setTrailer(null);
    setTrailerError(null);
    setTrailerLoading(false);
  };
  return {
    trailer,
    trailerLoading,
    trailerError,
    fetchMovieTrailer,
    clearTrailer,
  };
};

export default useMovieTrailer;
