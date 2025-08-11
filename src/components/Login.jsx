import { useState, useRef } from "react";
import { Background_url } from "../utils/constants";
import Header from "./Header";
import { checkValidData } from "../utils/validate";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { auth } from "../utils/firebase.js";
import { useNavigate } from "react-router-dom";
import { User_Avatar } from "../utils/constants";

const Login = () => {
  const [isSignInForm, setIsSignInForm] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const email = useRef(null);
  const password = useRef(null);
  const name = useRef(null);

  const toggleSignInForm = () => {
    setErrorMessage(null);
    setIsSignInForm(!isSignInForm);
  };

  const handleButtonClick = async () => {
    const emailVal = email.current?.value;
    const passwordVal = password.current?.value;
    const nameVal = name.current?.value;

    const message = isSignInForm
      ? checkValidData(emailVal, passwordVal, null)
      : checkValidData(emailVal, passwordVal, nameVal);

    setErrorMessage(message);
    if (message) return;

    setIsLoading(true);
    try {
      if (!isSignInForm) {
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          emailVal,
          passwordVal,
        );

        await updateProfile(userCredential.user, {
          displayName: nameVal,
          photoURL: User_Avatar,
        });

        let displayName = null;
        let attempts = 0;
        const maxAttempts = 15;

        while (!displayName && attempts < maxAttempts) {
          await userCredential.user.reload();
          displayName = auth.currentUser?.displayName;

          if (!displayName) {
            await new Promise((resolve) => setTimeout(resolve, 200));
            attempts++;
          }
        }
        navigate("/browse");
      } else {
        // Sign In
        await signInWithEmailAndPassword(auth, emailVal, passwordVal);
        navigate("/browse");
      }
    } catch (error) {
      setErrorMessage(error.code + " - " + error.message);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="relative min-h-screen">
      <Header />

      <div className="absolute inset-0 z-0">
        <img
          src={Background_url}
          alt="Netflix Background"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
        <form
          onSubmit={(e) => e.preventDefault()}
          className="bg-black opacity-85 rounded p-12 w-full max-w-md"
        >
          <h1 className="text-white text-3xl font-bold mb-8">
            {isSignInForm ? "Sign In" : "Sign Up"}
          </h1>

          <div className="space-y-4">
            {!isSignInForm && (
              <input
                type="text"
                ref={name}
                placeholder="Name"
                className="w-full p-4 bg-gray-700 text-white rounded border-0 placeholder-gray-400 focus:outline-none focus:bg-gray-600"
              />
            )}
            <input
              type="text"
              ref={email}
              placeholder="Email or mobile number"
              className="w-full p-4 bg-gray-700 text-white rounded border-0 placeholder-gray-400 focus:outline-none focus:bg-gray-600"
            />

            <input
              type="password"
              ref={password}
              placeholder="Password"
              className="w-full p-4 bg-gray-700 text-white rounded border-0 placeholder-gray-400 focus:outline-none focus:bg-gray-600"
            />

            <p className="text-red-500 font-bold">{errorMessage}</p>

            <button
              type="submit"
              className={`w-full flex justify-center items-center bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-4 rounded transition duration-200 disabled:opacity-50`}
              onClick={handleButtonClick}
              disabled={isLoading}
            >
              {isLoading ? (
                <svg
                  className="animate-spin h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4z"
                  ></path>
                </svg>
              ) : isSignInForm ? (
                "Sign In"
              ) : (
                "Sign Up"
              )}
            </button>
          </div>

          <div className="flex items-center justify-between mt-4 text-gray-400 text-sm">
            <label className="flex items-center">
              <input type="checkbox" className="mr-2" />
              Remember me
            </label>
            <a href="#" className="hover:underline">
              Need help?
            </a>
          </div>

          <div className="mt-16 text-gray-400">
            <p>
              {isSignInForm ? "New to Netflix?" : "Already registered?"}
              <a
                href="#"
                onClick={toggleSignInForm}
                className="text-white hover:underline ml-1"
              >
                {isSignInForm ? "Sign up now" : "Sign In now"}
              </a>
            </p>
          </div>

          <p className="text-xs text-gray-500 mt-4">
            This page is protected by Google reCAPTCHA to ensure you're not a
            bot.
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
