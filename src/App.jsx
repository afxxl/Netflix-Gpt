import Body from "./components/Body";

import { UserProvider } from "../src/utils/UserContext.jsx";
import { MovieProvider } from "./utils/MovieContext.jsx";

function App() {
  return (
    <UserProvider>
      <MovieProvider>
        <Body />
      </MovieProvider>
    </UserProvider>
  );
}

export default App;
