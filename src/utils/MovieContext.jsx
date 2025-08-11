import { createContext, useContext } from "react";
import useNowPlayingMovies from "../hooks/useNowPlayingMovies";

const MovieContext = createContext();

export const MovieProvider = ({ children }) => {
  const nowPlaying = useNowPlayingMovies();

  const value = {
    nowPlaying: {
      movies: nowPlaying.movies,
      mainMovieTrailer: nowPlaying.mainMovieTrailer,
      loading: nowPlaying.loading,
      error: nowPlaying.error,
      refetch: nowPlaying.refetch,
    },
  };

  return (
    <MovieContext.Provider value={value}>{children}</MovieContext.Provider>
  );
};

export const useMovies = () => {
  const context = useContext(MovieContext);
  if (!context) {
    throw new Error("useMovies must be used within a MovieProvider");
  }
  return context;
};

export default MovieContext;
