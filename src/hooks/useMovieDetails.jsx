import { useEffect, useState } from "react";

import { API_OPTIONS } from "../utils/constants";

const useMovieDetail = (movieId) => {
  const [movieDetail, setMovieDetail] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchMovieDetail = async () => {
    if (!movieId) return;

    try {
      setLoading(true);
      setError(null);
      const response = await fetch(
        `https://api.themoviedb.org/3/movie/${movieId}?append_to_response=videos,credits,similar`,
        API_OPTIONS,
      );
      const data = await response.json();
      setMovieDetail(data);
    } catch (error) {
      setError(error.message);
      setMovieDetail(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovieDetail();
  }, [movieId]);

  return {
    movieDetail,
    loading,
    error,
    refetch: fetchMovieDetail,
  };
};
export default useMovieDetail;
