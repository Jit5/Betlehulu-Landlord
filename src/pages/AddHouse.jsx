// AddHouse.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import AddSubAccount from "./AddSubAccount";

function AddHouse() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [guests, setGuests] = useState(0);
  const [bedrooms, setBedrooms] = useState(0);
  const [bathrooms, setBathrooms] = useState(0);
  const [totalRooms, setTotalRooms] = useState(0);
  const [area, setArea] = useState(0);
  const [price, setPrice] = useState(0);
  const [subcity, setSubcity] = useState("");
  const [sefer, setSefer] = useState("");
  const [woreda, setWoreda] = useState("");
  const [houseType, setHouseType] = useState("");
  const [floor, setFloor] = useState("");
  const [mapUrl, setMapUrl] = useState("");
  const [images, setImages] = useState([]);
  const [imageError, setImageError] = useState("");
  const [showSubAccountModal, setShowSubAccountModal] = useState(false);

  const buttonStyle =
    "w-8 h-8 flex items-center justify-center rounded-full transition-all duration-200";
  const activeButtonStyle = "bg-green-600 text-white hover:bg-green-700";
  const disabledButtonStyle = "bg-gray-200 text-gray-400 cursor-not-allowed";

  const handleImageUpload = (e) => {
    const newFiles = Array.from(e.target.files);

    if (images.length + newFiles.length > 5) {
      setImageError("You can only upload up to 5 images");
      return;
    }

    const validFiles = newFiles.filter((file) => {
      const isValid = file.type.startsWith("image/");
      const isValidSize = file.size <= 5 * 1024 * 1024; // 5MB limit
      return isValid && isValidSize;
    });

    if (validFiles.length !== newFiles.length) {
      setImageError(
        "Some files were invalid. Please only upload images under 5MB."
      );
      return;
    }

    setImages((prevImages) => [...prevImages, ...validFiles]);
    setImageError("");
  };

  async function getCoordinatesFromUrl(mapUrl) {
    let match;
    const patterns = [
      /@(-?\d+\.\d+),(-?\d+\.\d+)(?:,[\d.]+[a-z])?/,
      /\/place\/.*?\/@(-?\d+\.\d+),(-?\d+\.\d+)/,
      /!3d(-?\d+\.\d+)!2d(-?\d+\.\d+)/,
    ];

    for (const pattern of patterns) {
      match = mapUrl.match(pattern);
      if (match) {
        break;
      }
    }

    if (match && match.length >= 3) {
      const latitude = parseFloat(match[1]);
      const longitude = parseFloat(match[2]);
      return [longitude, latitude];
    }

    alert("Please input a valid map URL");
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (showSubAccountModal) {
      alert("Please create sub account first");
      return;
    }

    if (
      !title ||
      !images.length ||
      !subcity ||
      !sefer ||
      !woreda ||
      !houseType ||
      !floor ||
      !mapUrl
    ) {
      alert("Please fill in all required fields and upload at least one image");
      return;
    }

    const floorMapping = {
      Ground: 0,
      "1st": 1,
      "2nd": 2,
      "3rd": 3,
      higher: 4,
    };
    const mappedFloor = floorMapping[floor];

    const typeMapping = {
      "Single Room": "Single-Room",
      "Entire House": "Entire-house",
      Condominium: "Condomium",
      Apartment: "Appartement",
    };
    const mappedType = typeMapping[houseType];

    const coordinates = await getCoordinatesFromUrl(mapUrl);

    if (!coordinates) return;
    const [longitude, latitude] = coordinates;

    const houseData = {
      title,
      description,
      type: mappedType,
      NumberOfGustes: guests,
      location: {
        area: subcity,
        address: {
          sefer: sefer,
          woreda: woreda,
        },
        coordinates: [longitude, latitude],
      },
      Rooms: totalRooms,
      Bedrooms: bedrooms,
      Bathrooms: bathrooms,
      price,
      Area: area,
      Floor: mappedFloor,
      mapUrl: mapUrl,
    };

    navigate("/AmenitiesAdd", { state: { houseData, images } });
  };

  const numericFields = [
    {
      label: "Guests",
      value: guests,
      setValue: setGuests,
      min: 0,
      icon: "👥",
    },
    {
      label: "Bedrooms",
      value: bedrooms,
      setValue: setBedrooms,
      min: 0,
      icon: "🛏️",
    },
    {
      label: "Bathrooms",
      value: bathrooms,
      setValue: setBathrooms,
      min: 0,
      icon: "🚿",
    },
    {
      label: "Total Rooms",
      value: totalRooms,
      setValue: setTotalRooms,
      min: 0,
      icon: "🏠",
    },
    {
      label: "Area (m²)",
      value: area,
      setValue: setArea,
      min: 0,
      step: 10,
      icon: "📏",
    },
    {
      label: "Price (ETB)",
      value: price,
      setValue: setPrice,
      min: 0,
      step: 1000,
      icon: "💰",
    },
  ];

  return (
    <div>
      <Header />
      <div className="min-h-screen bg-gray-50 py-6 sm:py-12 mt-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl shadow-lg p-4 sm:p-8 mb-20"
          >
            <h1 className="text-2xl sm:text-4xl font-bold mb-2 sm:mb-4 text-gray-800 text-center">
              Share Your Property Details
            </h1>
            <p className="text-gray-600 mb-6 sm:mb-8 text-center text-base sm:text-lg">
              Help guests understand what your place offers
            </p>

            <div className="space-y-4 sm:space-y-8">
              {/* Title Input */}
              <div className="bg-gray-50 p-4 sm:p-6 rounded-xl hover:shadow-md transition-shadow duration-300">
                <div className="flex flex-col space-y-3">
                  <div className="flex items-center space-x-3">
                    <span className="text-xl sm:text-2xl">📝</span>
                    <span className="text-base sm:text-lg font-medium text-gray-700">
                      House Title*
                    </span>
                  </div>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter a catchy title for your property"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
                    maxLength={100}
                    required
                  />
                  <p className="text-xs text-gray-500">
                    {100 - title.length} characters remaining
                  </p>
                </div>
              </div>
              {/* Description Input */}
              <div className="bg-gray-50 p-4 sm:p-6 rounded-xl hover:shadow-md transition-shadow duration-300">
                <div className="flex flex-col space-y-3">
                  <div className="flex items-center space-x-3">
                    <span className="text-xl sm:text-2xl">📄</span>
                    <span className="text-base sm:text-lg font-medium text-gray-700">
                      House Description
                    </span>
                  </div>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe your property in detail"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 min-h-[120px]"
                    maxLength={500}
                  />
                  <p className="text-xs text-gray-500">
                    {500 - description.length} characters remaining
                  </p>
                </div>
              </div>
              {numericFields.map((item) => (
                <div
                  key={item.label}
                  className="bg-gray-50 p-4 sm:p-6 rounded-xl hover:shadow-md transition-shadow duration-300"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                    <div className="flex items-center space-x-3">
                      <span className="text-xl sm:text-2xl">{item.icon}</span>
                      <span className="text-base sm:text-lg font-medium text-gray-700">
                        {item.label}*
                      </span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <button
                        type="button"
                        onClick={() =>
                          item.setValue(
                            Math.max(item.value - (item.step || 1), item.min)
                          )
                        }
                        disabled={item.value <= item.min}
                        className={`${buttonStyle} ${
                          item.value <= item.min
                            ? disabledButtonStyle
                            : activeButtonStyle
                        }`}
                      >
                        -
                      </button>
                      <input
                        type="number"
                        value={item.value}
                        onChange={(e) =>
                          item.setValue(
                            Math.max(Number(e.target.value), item.min)
                          )
                        }
                        className="w-16 sm:w-20 text-center text-lg sm:text-xl font-semibold text-gray-800 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                        required
                      />
                      <button
                        type="button"
                        onClick={() =>
                          item.setValue(item.value + (item.step || 1))
                        }
                        className={`${buttonStyle} ${activeButtonStyle}`}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {/* House Type */}
              <div className="bg-gray-50 p-4 sm:p-6 rounded-xl hover:shadow-md transition-shadow duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                  <div className="flex items-center space-x-3">
                    <span className="text-xl sm:text-2xl">🏠</span>
                    <span className="text-base sm:text-lg font-medium text-gray-700">
                      House Type*
                    </span>
                  </div>
                  <select
                    value={houseType}
                    onChange={(e) => setHouseType(e.target.value)}
                    className="w-full sm:w-auto px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
                    required
                  >
                    <option value="">Select type</option>
                    <option value="Single Room">Single Room</option>
                    <option value="Entire House">Entire House</option>
                    <option value="Condominium">Condominium</option>
                    <option value="Apartment">Apartment</option>
                  </select>
                </div>
              </div>
              {/* Floor */}
              <div className="bg-gray-50 p-4 sm:p-6 rounded-xl hover:shadow-md transition-shadow duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                  <div className="flex items-center space-x-3">
                    <span className="text-xl sm:text-2xl">🔢</span>
                    <span className="text-base sm:text-lg font-medium text-gray-700">
                      Floor*
                    </span>
                  </div>
                  <select
                    value={floor}
                    onChange={(e) => setFloor(e.target.value)}
                    className="w-full sm:w-auto px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
                    required
                  >
                    <option value="">Select floor</option>
                    <option value="Ground">Ground</option>
                    <option value="1st">1st Floor</option>
                    <option value="2nd">2nd Floor</option>
                    <option value="3rd">3rd Floor</option>
                    <option value="higher">Higher</option>
                  </select>
                </div>
              </div>
              {/* Modified Location Section */}
              <div className="bg-gray-50 p-4 sm:p-6 rounded-xl hover:shadow-md transition-shadow duration-300">
                <div className="flex flex-col space-y-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-xl sm:text-2xl">📍</span>
                    <span className="text-base sm:text-lg font-medium text-gray-700">
                      Address Details*
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-600 mb-1">
                        Subcity
                      </label>
                      <select
                        value={subcity}
                        onChange={(e) => setSubcity(e.target.value)}
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
                        required
                      >
                        <option value="">Select Subcity</option>
                        <option value="Bole">Bole</option>
                        <option value="Kirkos">Kirkos</option>
                        <option value="Lemi Kura">Lemi Kura</option>
                        <option value="Nifas Silk Lafto">
                          Nifas Silk Lafto
                        </option>
                        <option value="Ledeta">Ledeta</option>
                        <option value="Kolfe Keranio">Kolfe Keranio</option>
                        <option value="Gullele">Gullele</option>
                        <option value="Arada">Arada</option>
                        <option value="Akaki Kaliti">Akaki Kaliti</option>
                        <option value="Addis ketema">Addis ketema</option>
                        <option value="Yeka">Yeka</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm text-gray-600 mb-1">
                        Sefer
                      </label>
                      <input
                        type="text"
                        value={sefer}
                        onChange={(e) => setSefer(e.target.value)}
                        placeholder="eg. Semit"
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-600 mb-1">
                        Woreda
                      </label>
                      <input
                        type="text"
                        value={woreda}
                        onChange={(e) => setWoreda(e.target.value)}
                        placeholder="eg. Woreda 02"
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Google Maps URL */}
              <div className="bg-gray-50 p-4 sm:p-6 rounded-xl hover:shadow-md transition-shadow duration-300">
                <div className="flex flex-col space-y-3">
                  <div className="flex items-center space-x-3">
                    <span className="text-xl sm:text-2xl">📍</span>
                    <span className="text-base sm:text-lg font-medium text-gray-700">
                      Google Maps Location URL*
                    </span>
                  </div>
                  <input
                    type="url"
                    value={mapUrl}
                    onChange={(e) => setMapUrl(e.target.value)}
                    placeholder="Paste Google Maps URL here"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
                    required
                  />
                </div>
              </div>
              {/* Images Upload */}
              <div className="bg-gray-50 p-4 sm:p-6 rounded-xl hover:shadow-md transition-shadow duration-300">
                <div className="flex flex-col space-y-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-xl sm:text-2xl">📸</span>
                    <span className="text-base sm:text-lg font-medium text-gray-700">
                      House Images (Up to 5)*
                    </span>
                  </div>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="w-full text-sm sm:text-base"
                    required={images.length === 0}
                  />
                  {imageError && (
                    <p className="text-red-500 text-sm">{imageError}</p>
                  )}
                  <div className="flex flex-wrap gap-2 sm:gap-4">
                    {images.map((file, index) => (
                      <div key={index} className="relative">
                        <div className="w-20 h-20 sm:w-24 sm:h-24 border rounded-lg overflow-hidden">
                          <img
                            src={URL.createObjectURL(file)}
                            alt={`Preview ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setImages(images.filter((_, i) => i !== index))
                          }
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center hover:bg-red-600"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-gray-500">
                    Upload up to 5 images of your property (house interior,
                    exterior, and compound)
                  </p>
                </div>
              </div>
            </div>

            <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4">
              <div className="max-w-6xl mx-auto flex justify-between items-center px-4">
                <button
                  type="button"
                  onClick={() => navigate("/Intro2")}
                  className="text-sm sm:text-base px-4 sm:px-6 py-2 text-gray-600 hover:text-gray-800"
                >
                  ← Back
                </button>
                <button
                  type="submit"
                  className="text-sm sm:text-base px-6 sm:px-8 py-2 sm:py-3 bg-green-700 text-white rounded-lg hover:bg-green-600 transition-colors duration-300"
                >
                  Save and Continue →
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
      {showSubAccountModal && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex justify-center items-center z-50">
          <div className="relative w-full max-w-md mx-auto">
            <AddSubAccount onClose={() => setShowSubAccountModal(false)} />
          </div>
        </div>
      )}
    </div>
  );
}

export default AddHouse;
