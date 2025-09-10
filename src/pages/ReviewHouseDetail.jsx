import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const ReviewHouseDetail = () => {
  const [houseDetails, setHouseDetails] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch the house details from localStorage or API
    const storedHouseData = localStorage.getItem("houseData");
    console.log("Stored House Data:", storedHouseData);
    if (storedHouseData) {
      const parsedData = JSON.parse(storedHouseData);
      setHouseDetails(parsedData);
      console.log("House details retrieved from localStorage:", parsedData); // Add this log
    } else {
      alert("No house details found.");
      navigate("/AddHouse");
    }
  }, [navigate]);

  if (!houseDetails) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-800 mb-6">
          Your Property Details
        </h1>

        {/* Display House Image */}
        {houseDetails.imageUrl && (
          <div className="mb-6">
            <img
              src={houseDetails.imageUrl}
              alt="Property"
              className="w-full h-64 object-cover rounded-lg shadow-md"
            />
          </div>
        )}

        {/* Display House Information */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            {houseDetails.title || "Property Title"}
          </h2>
          <p className="text-gray-600 mb-2">
            <strong>Location:</strong>{" "}
            {houseDetails.location || "Not specified"}
          </p>
          <p className="text-gray-600 mb-2">
            <strong>Price:</strong> ${houseDetails.price || "Not specified"}
          </p>
          <p className="text-gray-600">
            <strong>Description:</strong>{" "}
            {houseDetails.description || "No description provided."}
          </p>
        </div>

        {/* Display Amenities */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            Amenities
          </h3>
          {houseDetails.amenities && houseDetails.amenities.length > 0 ? (
            <ul className="grid grid-cols-2 gap-4">
              {houseDetails.amenities.map((amenity, index) => (
                <li
                  key={index}
                  className="flex items-center space-x-2 text-gray-700"
                >
                  <span className="text-green-500">&#10003;</span>
                  <span>{amenity}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-600">No amenities specified.</p>
          )}
        </div>

        <div className="mt-6 flex justify-between">
          <button
            onClick={() => navigate("/AddHouse")}
            className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400"
          >
            Edit Details
          </button>
          <button
            onClick={() => navigate("/DashboardLandlord")}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReviewHouseDetail;
