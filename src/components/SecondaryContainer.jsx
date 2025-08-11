import { useMovieContext } from "../utils/MovieContext";
import MovieList from "./MovieList";

const SecondaryContainer = () => {
  const { nowPlaying, popular, topRated, upcoming, trending, weeklyTrending } =
    useMovieContext();

  return (
    <div className="relative z-20">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black pointer-events-none"></div>

      <div className="relative px-4 md:px-12 lg:px-16 space-y-8">
        <MovieList
          title={"Now Playing"}
          movies={nowPlaying.movies}
          loading={nowPlaying.loading}
        />

        <MovieList
          title={"Popular Movies"}
          movies={popular.movies}
          loading={popular.loading}
        />

        <MovieList
          title={"Top Rated"}
          movies={topRated.movies}
          loading={topRated.loading}
        />

        <MovieList
          title={"Upcoming"}
          movies={upcoming.movies}
          loading={upcoming.loading}
        />
        <MovieList
          title={"Trending"}
          movies={trending.movies}
          loading={trending.loading}
        />
        <MovieList
          title={"Weekly Trending"}
          movies={weeklyTrending.movies}
          loading={weeklyTrending.loading}
        />
      </div>
    </div>
  );
};

export default SecondaryContainer;
