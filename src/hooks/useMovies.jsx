import { useEffect, useState } from "react";

import { API_OPTIONS } from "../utils/constants";

import useMovieTrailer from "./useMovieTrailer.jsx";

const useMovies = (endpoint, isAbsolute = false) => {
  const [movies, setMovies] = useState([]);
  const [mainMovie, setMainMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { trailer: mainMovieTrailer, fetchMovieTrailer: fetchTrailer } =
    useMovieTrailer();
  const getRandomMovie = (movieArray) => {
    if (!movieArray || movieArray.length === 0) return null;
    const randomIndex = Math.floor(Math.random() * movieArray.length);
    return movieArray[randomIndex];
  };

  const fetchMovies = async () => {
    if (!endpoint) return;

    try {
      setLoading(true);
      setError(null);

      const url = isAbsolute
        ? `https://api.themoviedb.org/3/${endpoint}`
        : `https://api.themoviedb.org/3/movie/${endpoint}`;

      const response = await fetch(url, API_OPTIONS);

      const data = await response.json();
      const movieList = data.results || [];
      setMovies(movieList);

      if (movieList.length > 0) {
        const randomMovie = getRandomMovie(movieList);
        setMainMovie(randomMovie);
        await fetchTrailer(randomMovie.id);
      }
    } catch (err) {
      setError(err.message);
      setMovies([]);
      setMainMovie(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, [endpoint]);

  return {
    movies,
    mainMovie,
    mainMovieTrailer,
    loading,
    error,
    refetch: fetchMovies,
  };
};
export default useMovies;
