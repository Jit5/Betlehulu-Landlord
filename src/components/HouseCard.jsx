import { useState } from "react";
import PropTypes from "prop-types";
import {
  FaChevronLeft,
  FaChevronRight,
  FaBed,
  FaMoneyBill,
  FaMap,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import StatusChange from "./StatusChange";

const HouseCard = ({
  images,
  title,
  description,
  area,
  price,
  rooms,
  houseId,
  status,
  location,
  type,
  onStatusChange,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const navigate = useNavigate();

  const handlePrev = (e) => {
    e.stopPropagation();
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setCurrentIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const handleStatusClick = () => {
    if (status === "rented") {
      setIsStatusModalOpen(true);
    }
  };

  const handleStatusChangeConfirm = async (newStatus) => {
    await onStatusChange(newStatus);
    setIsStatusModalOpen(false);
  };

  const handleDotClick = (index, e) => {
    e.stopPropagation();
    setCurrentIndex(index);
  };

  const handleEditClick = () => {
    if (status === "available") {
      navigate(`/HouseEdit/${houseId}`);
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case "available":
        return "bg-green-100 text-green-800";
      case "rented":
        return "bg-red-100 text-red-800";
      case "review":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusText = () => {
    switch (status) {
      case "available":
        return "Available for Rent";
      case "rented":
        return "Rented";
      case "review":
        return "Under Review";
      default:
        console.warn("Unexpected status:", status); // Add a warning for unexpected statuses
        return "Unknown Status";
    }
  };

  const formattedAddress =
    typeof location === "object" && location !== null
      ? `${location.sefer}, ${location.woreda}`
      : location;

  return (
    <>
      <div className="relative w-full max-w-sm sm:max-w-xs mx-auto h-auto border border-gray-200 rounded-lg overflow-hidden shadow-lg m-2 sm:m-4 transition-transform transform hover:scale-105 bg-white flex flex-col">
        {/* Status Badge */}
        <div
          className={`absolute top-0 left-0 z-10 m-2 px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${getStatusColor()} cursor-pointer ${
            status === "rented" ? "hover:opacity-80" : "pointer-events-none"
          }`}
          onClick={handleStatusClick}
          title={
            status === "rented"
              ? "Click to change status"
              : "Status cannot be changed"
          }
        >
          {getStatusText()}
        </div>

        <div className="relative w-full h-40 sm:h-52 group">
          <img
            src={images[currentIndex]}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-200 ease-in-out"
          />
          <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-[#4f9857] to-transparent"></div>

          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1 z-10">
            {images.map((_, index) => (
              <div
                key={index}
                className={`h-1.5 sm:h-2 w-1.5 sm:w-2 rounded-full cursor-pointer transition duration-300 ${
                  currentIndex === index ? "bg-[#4f9857]" : "bg-gray-300"
                }`}
                onClick={(e) => handleDotClick(index, e)}
              ></div>
            ))}
          </div>

          {/* Navigation buttons - Always visible on mobile, hover on desktop */}
          <button
            onClick={handlePrev}
            className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white p-1.5 sm:p-2 rounded-full shadow-md hover:bg-gray-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200"
          >
            <FaChevronLeft className="text-[#4f9857] text-sm sm:text-base" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white p-1.5 sm:p-2 rounded-full shadow-md hover:bg-gray-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200"
          >
            <FaChevronRight className="text-[#4f9857] text-sm sm:text-base" />
          </button>
        </div>

        <div className="p-3 sm:p-4 flex-grow">
          <div className="flex justify-around items-center text-center mb-2 sm:mb-3">
            <div className="flex flex-col items-center">
              <FaMap className="text-[#4f9857] mb-1 text-sm sm:text-base" />
              <span className="text-xs sm:text-sm text-gray-600">
                {area} m²
              </span>
            </div>
            <div className="h-6 w-px bg-gray-300 mx-1 sm:mx-2"></div>
            <div className="flex flex-col items-center">
              <FaMoneyBill className="text-[#4f9857] mb-1 text-sm sm:text-base" />
              <span className="text-xs sm:text-sm text-gray-600">${price}</span>
            </div>
            <div className="h-6 w-px bg-gray-300 mx-1 sm:mx-2"></div>
            <div className="flex flex-col items-center">
              <FaBed className="text-[#4f9857] mb-1 text-sm sm:text-base" />
              <span className="text-xs sm:text-sm text-gray-600">
                {rooms} Rooms
              </span>
            </div>
          </div>

          <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-1 truncate">
            {title}
          </h3>
          <p className="text-xs sm:text-sm text-gray-600 mb-2 sm:mb-3 line-clamp-2">
            {description}
          </p>

          <div className="flex justify-between text-xs sm:text-sm text-gray-600 mb-2 sm:mb-3">
            <span className="truncate mr-2">{formattedAddress}</span>
            <span className="truncate">{type}</span>
          </div>
        </div>

        <div className="flex items-center justify-center bg-gray-50 p-1 border-t border-gray-200">
          <button
            onClick={handleEditClick}
            className={`text-[#4f9857] hover:text-green-800 text-xs sm:text-sm font-bold p-2 transition duration-200 ${
              status !== "available" ? "pointer-events-none opacity-50" : ""
            }`}
          >
            Edit
          </button>
        </div>
      </div>
      <StatusChange
        isOpen={isStatusModalOpen}
        onClose={() => setIsStatusModalOpen(false)}
        onConfirm={handleStatusChangeConfirm}
        currentStatus={status}
      />
    </>
  );
};

HouseCard.propTypes = {
  images: PropTypes.arrayOf(PropTypes.string).isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  area: PropTypes.number.isRequired,
  price: PropTypes.number.isRequired,
  rooms: PropTypes.number.isRequired,
  houseId: PropTypes.string.isRequired,
  status: PropTypes.oneOf(["available", "rented", "review"]).isRequired,
  location: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.shape({
      subCity: PropTypes.string,
      sefer: PropTypes.string,
      woreda: PropTypes.string,
    }),
  ]).isRequired,
  type: PropTypes.string.isRequired,
  onStatusChange: PropTypes.func.isRequired,
};

export default HouseCard;
