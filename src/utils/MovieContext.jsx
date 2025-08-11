import { createContext, useContext } from "react";
import useMovies from "../hooks/useMovies.jsx";

const MovieContext = createContext();

export const MovieProvider = ({ children }) => {
  const nowPlaying = useMovies("now_playing");
  const popular = useMovies("popular");
  const topRated = useMovies("top_rated");
  const upcoming = useMovies("upcoming");
  const trending = useMovies("trending/movie/day", true);
  const weeklyTrending = useMovies("trending/movie/week", true);

  const value = {
    nowPlaying,
    popular,
    topRated,
    upcoming,
    trending,
    weeklyTrending,
  };

  return (
    <MovieContext.Provider value={value}>{children}</MovieContext.Provider>
  );
};

export const useMovieContext = () => {
  const context = useContext(MovieContext);
  if (!context) {
    throw new Error("useMovies must be used within a MovieProvider");
  }
  return context;
};

export default MovieContext;
