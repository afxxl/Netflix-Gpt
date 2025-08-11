import { useNavigate } from "react-router-dom";

const ErrorPage = () => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate("/");
  };

  const handleGoBack = () => {
    window.history.back();
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-4">
      <div className="text-center max-w-md mx-auto">
        <h1 className="text-6xl md:text-8xl font-bold text-red-600 mb-4">
          404
        </h1>

        <h2 className="text-2xl md:text-3xl font-bold mb-4">Page Not Found</h2>

        <p className="text-gray-400 mb-8 text-sm md:text-base">
          The page you're looking for doesn't exist or has been moved.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={handleGoHome}
            className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded transition-colors duration-200"
          >
            Go Home
          </button>

          <button
            onClick={handleGoBack}
            className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white font-semibold rounded transition-colors duration-200"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
