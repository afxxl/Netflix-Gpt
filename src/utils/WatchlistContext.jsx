import { createContext, useContext, useState } from "react";

const WatchListContext = createContext();

export const WatchListProvider = ({ children }) => {
  const [watchList, setWatchList] = useState([]);

  const addToWatchlist = (movie) => {
    setWatchList((prev) => {
      if (prev.find((item) => item.id === movie.id)) {
        return prev;
      }

      return [...prev, movie];
    });
  };

  const removeFromWatchlist = (movieId) => {
    setWatchList((prev) => prev.filter((movie) => movie.id !== movieId));
  };

  const isInWatchlist = (movieId) => {
    return watchList.some((movie) => movie.id === movieId);
  };

  const value = {
    watchList,
    addToWatchlist,
    removeFromWatchlist,
    isInWatchlist,
  };

  return (
    <WatchListContext.Provider value={value}>
      {children}
    </WatchListContext.Provider>
  );
};

export const useWatchlist = () => {
  const context = useContext(WatchListContext);
  if (!context) {
    throw new Error("useWatchlist must be used within a WatchListProvider");
  }
  return context;
};

export default WatchListContext;
