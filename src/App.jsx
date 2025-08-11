import Body from "./components/Body";

import { UserProvider } from "../src/utils/UserContext.jsx";
import { MovieProvider } from "./utils/MovieContext.jsx";
import { WatchListProvider } from "./utils/WatchlistContext.jsx";

function App() {
  return (
    <UserProvider>
      <MovieProvider>
        <WatchListProvider>
          <Body />
        </WatchListProvider>
      </MovieProvider>
    </UserProvider>
  );
}

export default App;
