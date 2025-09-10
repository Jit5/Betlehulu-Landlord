import { useRef, useState, useEffect } from "react";
import SignaturePad from "react-signature-canvas";
import Header from "../components/Header";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import { useQuery } from "@tanstack/react-query";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaTimes, FaDownload, FaArrowRight } from "react-icons/fa";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";

const API_BASE_URL = "http://localhost:8000/api/betlehulu";

const SignContract = () => {
  const signaturePadRef = useRef(null);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const token = localStorage.getItem("token");
  const [showRegulationModal, setShowRegulationModal] = useState(false);

  const regulationImages = Array.from({ length: 10 }, (_, i) =>
    import(`../assets/Regulation${i + 1}.jpg`).then((module) => module.default)
  );

  const [resolvedImages, setResolvedImages] = useState([]);

  useEffect(() => {
    Promise.all(regulationImages)
      .then((resolved) => setResolvedImages(resolved))
      .catch((error) => console.error("Error resolving images", error));
  }, []);

  const {
    data: userData,
    isLoading: isUserLoading,
    isError: isUserError,
    error: userError,
  } = useQuery({
    queryKey: ["user"],
    queryFn: async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/User/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        return response.data.user;
      } catch (error) {
        console.error("Error fetching user data:", error);
        throw error;
      }
    },
  });

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    centerMode: true,
    centerPadding: "0px",
  };

  const landlordName = userData
    ? `${userData.firstName} ${userData.lastName}`
    : "Landlord";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (!token) {
      toast.error("Authentication required. Please login again.");
      navigate("/login");
      return;
    }

    // Check if signature pad is empty
    if (signaturePadRef.current.isEmpty()) {
      toast.error("Please provide your signature before submitting");
      setLoading(false);
      return;
    }

    try {
      const signatureData = signaturePadRef.current.toDataURL();

      const contractData = {
        landlordSignature: signatureData,
        landlordName: landlordName,
        dateSignature: new Date().toISOString(),
      };

      const response = await axios.post(
        `${API_BASE_URL}/contract/contracts/template`,
        contractData,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Show success toast
      toast.success("Contract signed successfully!", {
        duration: 3000,
      });

      // Navigate after toast shows
      setTimeout(() => {
        navigate("/DashboardLandlord");
      }, 2000);
    } catch (err) {
      const errorMessage =
        err.response?.data?.message ||
        "Failed to submit contract. Please try again.";
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const clearSignature = () => {
    signaturePadRef.current.clear();
  };

  if (isUserLoading) {
    return <div className="text-center">Loading Landlord Data...</div>;
  }
  if (isUserError) {
    return (
      <div className="text-center">
        {" "}
        Error fetching data: {userError.message}
      </div>
    );
  }

  const handleOpenRegulationModal = () => {
    setShowRegulationModal(true);
  };

  const handleCloseModal = () => {
    setShowRegulationModal(false);
  };

  const handleDownload = (imageSrc, index) => {
    const link = document.createElement("a");
    link.href = imageSrc;
    link.download = `Regulation${index + 1}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  return (
    <div>
      <Toaster position="top-right" reverseOrder={false} />
      <Header />
      <div className="max-w-4xl mx-auto p-6 mt-14">
        {error && (
          <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-6 rounded-r-lg">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg
                  className="h-5 w-5 text-red-400"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Rest of your component remains the same */}

        <div className="bg-white shadow-lg rounded-lg p-8">
          <div className="space-y-6 contract-document">
            <div className="text-center mb-8">
              <h1 className="text-2xl font-bold mb-2">
                የመኖሪያ ቤት የአከራይ ተከራይ ውል
              </h1>
            </div>

            <div className="space-y-6 text-gray-700 leading-relaxed">
              <div>
                <p className="mt-4">
                  <strong>የአከራይ ስም :</strong> {landlordName}
                  <br />
                </p>
              </div>

              <div>
                <h2 className="font-bold text-lg mt-8 mb-4">
                  1. GOVERNMENT REGULATIONS
                </h2>
                <p className="mb-4">
                  The following government regulations shall be observed:
                </p>
                <ol className="list-decimal pl-6 space-y-2">
                  <li>
                    Rent must be paid within the first 5 days of each month
                  </li>
                  <li>
                    The security deposit must be equal to one month's rent
                  </li>
                  <li>Property maintenance is the landlord's responsibility</li>
                  <li>Tenants must give 30 days notice before moving out</li>
                  <li>
                    No major alterations without landlord's written permission
                  </li>
                </ol>
              </div>
              <div className="flex justify-end">
                <button
                  onClick={handleOpenRegulationModal}
                  className="text-blue-500 hover:text-blue-700 text-sm underline mb-4"
                >
                  Read the full goverment regulation
                </button>
              </div>

              <div>
                <h2 className="font-bold text-lg mt-8 mb-4">
                  2. ACKNOWLEDGMENT AND AGREEMENT
                </h2>
                <p className="text-justify">
                  I, {landlordName}, the undersigned Landlord, hereby
                  acknowledge that I have read and understood all terms and
                  conditions outlined in this Agreement. I agree to comply with
                  all government rules and regulations regarding property
                  rental, including those not explicitly stated in this
                  contract. Furthermore, I agree to abide by Betlehulu's privacy
                  policy and terms of service.
                </p>
              </div>

              <div className="mt-8">
                <h2 className="font-bold text-lg mb-4">3. SIGNATURE</h2>
                <div className="border border-gray-300 rounded-lg p-1 mb-2">
                  <SignaturePad
                    ref={signaturePadRef}
                    canvasProps={{
                      className: "w-full h-40",
                    }}
                  />
                </div>
                <div className="flex justify-between items-center">
                  <button
                    onClick={clearSignature}
                    className="text-sm text-gray-600 hover:text-gray-800"
                    type="button"
                  >
                    Clear Signature
                  </button>
                  <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className={`bg-[#4f9857] text-white px-6 py-2 rounded-lg hover:bg-[#3d7744] ${
                      loading ? "opacity-50 cursor-not-allowed" : ""
                    }`}
                    type="button"
                  >
                    {loading ? (
                      <div className="flex items-center">
                        <svg
                          className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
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
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Submitting...
                      </div>
                    ) : (
                      "Sign & Submit Contract"
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-200 text-center text-sm text-gray-500">
                <p>Betlehulu Property Rental Services</p>
                <p>
                  This is a legally binding document. Please read carefully
                  before signing.
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* Regulation Modal */}
        {showRegulationModal && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center"
            onClick={handleCloseModal}
          >
            <div
              className="relative bg-gray-100 rounded-lg max-w-4xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={handleCloseModal}
                className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 focus:outline-none"
              >
                <FaTimes className="h-6 w-6" />
              </button>
              <div className="text-center font-semibold text-xl py-4 text-gray-700">
                Please Read all the regulations
              </div>
              <Slider {...settings}>
                {resolvedImages.map((image, index) => (
                  <div
                    key={index}
                    className="p-4 flex flex-col items-center justify-center"
                  >
                    <TransformWrapper
                      initialScale={1}
                      minScale={1}
                      maxScale={3}
                    >
                      <TransformComponent
                        wrapperStyle={{
                          width: "100%",
                          height: "100%",
                        }}
                      >
                        <div className="flex items-center justify-center">
                          <img
                            src={image}
                            alt={`Regulation ${index + 1}`}
                            className="w-full h-auto object-contain max-h-[70vh] cursor-zoom-in"
                          />
                        </div>
                      </TransformComponent>
                    </TransformWrapper>
                    <button
                      onClick={() => handleDownload(image, index)}
                      className="mt-2 bg-gray-200 text-gray-700 px-3 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-300 focus:outline-none"
                    >
                      <FaDownload className="w-4 h-4" />
                      Download
                    </button>
                  </div>
                ))}
              </Slider>
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-600">
                <FaArrowRight className="w-8 h-8" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SignContract;
