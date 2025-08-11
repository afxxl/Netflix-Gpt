import Footer from "./Footer.jsx";
import Header from "./Header";
import MainContainer from "./MainContainer.jsx";
import SecondaryContainer from "./SecondaryContainer.jsx";

const Browse = () => {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <MainContainer />
      <div className="relative z-20 -mt-20 md:-mt-32">
        <SecondaryContainer />
      </div>
      <Footer />
    </div>
  );
};

export default Browse;
