import { useContext } from "react";
import { Navigate } from "react-router-dom";
import UserContext from "../utils/UserContext";
import Login from "./Login";
import Browse from "./Browse";
import Error from "./Error";
import { Routes, Route } from "react-router-dom";

const Body = () => {
  const { user, loading } = useContext(UserContext);
  console.log(user);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          user?.isLoggedIn ? <Navigate to="/browse" replace /> : <Login />
        }
      />
      <Route
        path="/browse"
        element={user?.isLoggedIn ? <Browse /> : <Navigate to="/" replace />}
      />
      <Route path="*" element={<Error />} />
    </Routes>
  );
};

export default Body;
