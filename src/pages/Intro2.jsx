import { useNavigate } from "react-router-dom";
import houseBasics from "../assets/house-basics.jpg";
import Header from "../components/Header";

function Intro2() {
  const navigate = useNavigate();

  return (
    <div>
      <Header />
      <div className="min-h-screen bg-white mt-14">
        {/* Header */}
        <header className="p-6 flex justify-between items-center">
          <div className="text-green-600">
            <svg className="w-8 h-8" viewBox="0 0 32 32" fill="currentColor">
              <path d="M16 3c7.2 0 13 5.8 13 13s-5.8 13-13 13S3 23.2 3 16 8.8 3 16 3z" />
            </svg>
            <svg className="w-16 h-16" viewBox="0 0 32 32" fill="currentColor">
              <path d="M16 3c7.2 0 13 5.8 13 13s-5.8 13-13 13S3 23.2 3 16 8.8 3 16 3z" />
            </svg>
          </div>
        </header>

        {/* Main content */}
        <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left side - Text content */}
          <div>
            <p className="text-sm text-gray-600 mb-2">Step 1</p>
            <h1 className="text-4xl font-bold mb-4">
              Tell us about your place
            </h1>
            <p className="text-gray-600 mb-12">
              In this step, we&apos;ll ask you which type of property you have
              and if guests will book the entire place or just a room. Then let
              us know the location and how many guests can stay.
            </p>
          </div>

          {/* Right side - Image */}
          <div className="lg:relative hidden lg:block">
            <div className="w-full h-[500px] bg-gray-100 rounded-lg overflow-hidden">
              <img
                src={houseBasics}
                alt="House Basics"
                className="object-cover w-full h-full"
              />
            </div>
          </div>
          {/* Mobile Image */}
          <div className="lg:hidden w-full relative bottom-12">
            <img
              src={houseBasics}
              alt="House Basics"
              className="object-cover w-full h-60 rounded-lg"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="fixed bottom-0 left-0 right-0 p-6 bg-white border-t">
          <div className="max-w-6xl mx-auto flex justify-between">
            <button
              onClick={() => navigate("/Intro1")}
              className="text-black hover:underline"
            >
              Back
            </button>
            <button
              onClick={() => navigate("/AddHouse")}
              className="bg-green-700 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Intro2;
