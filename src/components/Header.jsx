import { Logo_url } from "../utils/constants";
import UserContext from "../utils/UserContext";
import { useContext, useState } from "react";
import { User_Avatar } from "../utils/constants";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const { user, logoutUser } = useContext(UserContext);
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="bg-gradient-to-b from-black via-black/80 to-transparent text-white fixed top-0 left-0 w-full z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
        <div className="flex items-center">
          <img
            className="w-20 sm:w-24 md:w-32 lg:w-40 object-contain cursor-pointer hover:scale-105 transition-transform duration-200"
            src={Logo_url}
            alt="Netflix"
            onClick={() => navigate("/browse")}
          />
        </div>

        <nav className="hidden lg:flex items-center space-x-8 text-sm font-medium">
          <button
            onClick={() => navigate("/browse")}
            className="hover:text-gray-300 transition-colors duration-200"
          >
            Home
          </button>
          <a
            href="#"
            className="hover:text-gray-300 transition-colors duration-200"
          >
            TV Shows
          </a>
          <a
            href="#"
            className="hover:text-gray-300 transition-colors duration-200"
          >
            Movies
          </a>
          <a
            href="#"
            className="hover:text-gray-300 transition-colors duration-200"
          >
            New & Popular
          </a>
          <button
            onClick={() => navigate("/watchlist")}
            className="hover:text-gray-300 transition-colors duration-200"
          >
            My List
          </button>
        </nav>

        {user && user?.isLoggedIn && (
          <div className="flex items-center space-x-3 sm:space-x-4">
            <button className="hidden sm:block p-2 hover:bg-gray-800 rounded-full transition-colors duration-200">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </button>

            <button className="hidden sm:block p-2 hover:bg-gray-800 rounded-full transition-colors duration-200">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 17h5l-5 5v-5zM4 19h9a2 2 0 002-2V7a2 2 0 00-2-2H4a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </button>

            <div className="relative">
              <div
                className="flex items-center space-x-1 sm:space-x-2 cursor-pointer group"
                onClick={() => setShowDropdown(!showDropdown)}
              >
                <img
                  src={User_Avatar}
                  alt="Profile"
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded object-cover group-hover:ring-2 group-hover:ring-white/50 transition-all duration-200"
                />
                <svg
                  className={`w-3 h-3 sm:w-4 sm:h-4 transition-transform duration-200 ${showDropdown ? "rotate-180" : "rotate-0"}`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>

              {showDropdown && (
                <>
                  <div className="absolute right-0 mt-2 w-44 sm:w-48 bg-black/95 backdrop-blur-sm border border-gray-700 rounded-sm shadow-2xl z-[999]">
                    <div className="py-1">
                      <div className="px-4 py-3 border-b border-gray-700">
                        <div className="flex items-center space-x-3">
                          <img
                            src={User_Avatar}
                            alt="Profile"
                            className="w-6 h-6 rounded object-cover"
                          />
                          <span className="text-white font-medium text-sm truncate">
                            {user.name}
                          </span>
                        </div>
                      </div>

                      <div className="py-1">
                        <button className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-gray-800/50 transition-colors duration-200">
                          Manage Profiles
                        </button>
                        <button className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-gray-800/50 transition-colors duration-200">
                          Account
                        </button>
                        <button className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-gray-800/50 transition-colors duration-200">
                          Help Centre
                        </button>

                        <div className="border-t border-gray-700 my-1"></div>

                        <button
                          onClick={() => logoutUser()}
                          className="w-full text-left px-4 py-3 text-sm text-white hover:bg-gray-800/50 transition-colors duration-200 font-medium"
                        >
                          Sign out of Netflix
                        </button>
                      </div>
                    </div>
                  </div>

                  <div
                    className="fixed inset-0 z-[998]"
                    onClick={() => setShowDropdown(false)}
                  />
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
