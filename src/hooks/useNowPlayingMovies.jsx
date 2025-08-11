import { useEffect, useState } from "react";
import { API_OPTIONS } from "../utils/constants";

const useNowPlayingMovies = () => {
  const [movies, setMovies] = useState([]);
  const [mainMovieTrailer, setMainMovieTrailer] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchMovieTrailer = async (movieId) => {
    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/movie/${movieId}/videos?language=en-US`,
        API_OPTIONS,
      );

      const data = await response.json();

      const filterData = data.results.filter(
        (video) => video.type === "Trailer",
      );

      const trailer = filterData.length ? filterData[0] : data.results[0];

      setMainMovieTrailer(trailer);
    } catch (error) {
      console.log("Failed to fetch trailer:", error);
      setMainMovieTrailer(null);
    }
  };

  const fetchMovies = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(
        "https://api.themoviedb.org/3/movie/now_playing",
        API_OPTIONS,
      );

      const data = await response.json();
      const movieList = data.results || [];
      setMovies(movieList);

      if (movieList.length > 0) {
        await fetchMovieTrailer(movieList[0].id);
      }
    } catch (err) {
      setError(err.message);
      setMovies([]);
      setMainMovieTrailer(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  return { movies, mainMovieTrailer, loading, error, refetch: fetchMovies };
};

export default useNowPlayingMovies;
