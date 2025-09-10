import { useNavigate } from "react-router-dom";
import houseBasics from "../assets/house-basics.jpg";
import housePhotos from "../assets/house-photos.jpg";
import housePricing from "../assets/house-pricing.jpg";
import Header from "../components/Header";

function Intro1() {
  const navigate = useNavigate();

  return (
    <div>
      <Header />
      <div className="min-h-screen bg-white mt-14">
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
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left Column - Steps */}
          <div className="pt-8">
            <h1 className="text-4xl font-bold mb-12 leading-tight">
              It&apos;s easy to get started on listing your property
            </h1>

            <div className="space-y-12">
              {[
                {
                  number: 1,
                  title: "Tell us about your place",
                  description:
                    "Share some basic info, like where it is and how many guests can stay.",
                },
                {
                  number: 2,
                  title: "Make it stand out",
                  description:
                    "Add 5 or more photos plus a title and description—we&apos;ll help you out.",
                },
                {
                  number: 3,
                  title: "Finish up and publish",
                  description:
                    "Choose a starting price, verify a few details, then publish your listing.",
                },
              ].map((step) => (
                <div key={step.number} className="flex items-start gap-4 group">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center font-semibold text-gray-600 group-hover:bg-gray-200 transition-colors">
                      {step.number}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                    <p className="text-gray-600 text-lg">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Images */}
          <div className="hidden lg:flex flex-col justify-center space-y-12 pl-8">
            {[
              {
                image: houseBasics,
                title: "Basic Info",
                description: "Location & Capacity",
              },
              {
                image: housePhotos,
                title: "Photos & Details",
                description: "Make your listing attractive",
              },
              {
                image: housePricing,
                title: "Pricing & Publishing",
                description: "Set your terms",
              },
            ].map((item) => (
              <div key={item.title} className="relative">
                <div className="w-96 h-32 bg-white rounded-xl p-4 flex items-center transform hover:scale-105 transition-transform duration-300 shadow-lg">
                  <div className="w-24 h-24 rounded-lg mr-4 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-center">
                    <h4 className="font-semibold text-lg">{item.title}</h4>
                    <p className="text-gray-500">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Images */}
          <div className="lg:hidden flex flex-col space-y-12">
            {[
              {
                image: houseBasics,
                title: "Basic Info",
                description: "Location & Capacity",
              },
              {
                image: housePhotos,
                title: "Photos & Details",
                description: "Make your listing attractive",
              },
              {
                image: housePricing,
                title: "Pricing & Publishing",
                description: "Set your terms",
              },
            ].map((item) => (
              <div key={item.title} className="relative">
                <div className="w-full h-32 bg-white rounded-xl p-4 flex items-center shadow-lg">
                  <div className="w-24 h-24 rounded-lg mr-4 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-center">
                    <h4 className="font-semibold text-lg">{item.title}</h4>
                    <p className="text-gray-500">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t">
          <div className="max-w-7xl mx-auto flex justify-end">
            <button
              onClick={() => navigate("/Intro2")}
              className="bg-green-700 text-white px-8 py-3 rounded-lg hover:bg-green-600 transition-colors text-lg font-semibold"
            >
              Get started
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Intro1;
