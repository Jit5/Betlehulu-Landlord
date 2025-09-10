import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Header from "../components/Header";

function HouseEdit() {
  const navigate = useNavigate();
  const { houseId } = useParams();
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState("details");

  // State for house details
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [guests, setGuests] = useState(0);
  const [bedrooms, setBedrooms] = useState(0);
  const [bathrooms, setBathrooms] = useState(0);
  const [area, setArea] = useState(0);
  const [price, setPrice] = useState(0);
  const [location, setLocation] = useState("");
  const [houseType, setHouseType] = useState("");
  const [floor, setFloor] = useState("");
  const [mapUrl, setMapUrl] = useState("");
  const [images, setImages] = useState([]);
  const [imageError, setImageError] = useState("");
  const [selectedAmenities, setSelectedAmenities] = useState([]);

  const buttonStyle =
    "w-8 h-8 flex items-center justify-center rounded-full transition-all duration-200";
  const activeButtonStyle = "bg-green-600 text-white hover:bg-green-700";
  const disabledButtonStyle = "bg-gray-200 text-gray-400 cursor-not-allowed";

  // Simulated data fetch
  useEffect(() => {
    // Simulate API call to fetch house data
    setTimeout(() => {
      // Mock data - replace with actual API call
      setTitle("Sample House Title");
      setDescription("Sample description...");
      setGuests(4);
      setBedrooms(2);
      setBathrooms(1);
      setArea(120);
      setPrice(5000);
      setLocation("Bole");
      setHouseType("Apartment");
      setFloor("2nd");
      setMapUrl("https://maps.google.com/...");
      setSelectedAmenities(["WiFi", "Kitchen", "Parking"]);
      setIsLoading(false);
    }, 1000);
  }, [houseId]);

  const handleImageUpload = (e) => {
    const newFiles = Array.from(e.target.files);

    if (images.length + newFiles.length > 5) {
      setImageError("You can only upload up to 5 images");
      return;
    }

    const validFiles = newFiles.filter((file) => {
      const isValid = file.type.startsWith("image/");
      const isValidSize = file.size <= 5 * 1024 * 1024;
      return isValid && isValidSize;
    });

    if (validFiles.length !== newFiles.length) {
      setImageError(
        "Some files were invalid. Please only upload images under 5MB."
      );
      return;
    }

    setImageError("");
    setImages((prevImages) => [...prevImages, ...validFiles]);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      // Add actual API call here

      navigate("/dashboard"); // Or wherever you want to redirect after saving
    } catch (error) {
      alert("Failed to save changes. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-green-500"></div>
      </div>
    );
  }

  return (
    <div>
      <Header />
      <div className="min-h-screen bg-gray-50 py-6 sm:py-12 mt-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-8 mb-20">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
                Edit Property
              </h1>
              <button
                onClick={() => navigate(-1)}
                className="text-gray-600 hover:text-gray-800"
              >
                ✕
              </button>
            </div>

            {/* Tab Navigation */}
            <div className="flex space-x-4 mb-8 border-b">
              <button
                onClick={() => setActiveTab("details")}
                className={`pb-2 px-4 ${
                  activeTab === "details"
                    ? "border-b-2 border-green-500 text-green-600"
                    : "text-gray-600"
                }`}
              >
                Details
              </button>
              <button
                onClick={() => setActiveTab("amenities")}
                className={`pb-2 px-4 ${
                  activeTab === "amenities"
                    ? "border-b-2 border-green-500 text-green-600"
                    : "text-gray-600"
                }`}
              >
                Amenities
              </button>
              <button
                onClick={() => setActiveTab("images")}
                className={`pb-2 px-4 ${
                  activeTab === "images"
                    ? "border-b-2 border-green-500 text-green-600"
                    : "text-gray-600"
                }`}
              >
                Images
              </button>
            </div>

            <form onSubmit={handleSave}>
              {activeTab === "details" && (
                <div className="space-y-6">
                  {/* Title Input */}
                  <div className="bg-gray-50 p-4 rounded-xl">
                    <div className="flex flex-col space-y-3">
                      <label className="text-gray-700 font-medium">
                        Title*
                      </label>
                      <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-green-500"
                        required
                      />
                    </div>
                  </div>

                  {/* Description Input */}
                  <div className="bg-gray-50 p-4 rounded-xl">
                    <div className="flex flex-col space-y-3">
                      <label className="text-gray-700 font-medium">
                        Description
                      </label>
                      <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-green-500 min-h-[120px]"
                      />
                    </div>
                  </div>

                  {/* Numeric Inputs Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { label: "Guests", value: guests, setValue: setGuests },
                      {
                        label: "Bedrooms",
                        value: bedrooms,
                        setValue: setBedrooms,
                      },
                      {
                        label: "Bathrooms",
                        value: bathrooms,
                        setValue: setBathrooms,
                      },
                      { label: "Area (m²)", value: area, setValue: setArea },
                      {
                        label: "Price (ETB)",
                        value: price,
                        setValue: setPrice,
                      },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="bg-gray-50 p-4 rounded-xl"
                      >
                        <label className="text-gray-700 font-medium">
                          {item.label}
                        </label>
                        <div className="flex items-center space-x-4 mt-2">
                          <button
                            type="button"
                            onClick={() =>
                              item.setValue(Math.max(0, item.value - 1))
                            }
                            className={
                              buttonStyle +
                              " " +
                              (item.value <= 0
                                ? disabledButtonStyle
                                : activeButtonStyle)
                            }
                          >
                            -
                          </button>
                          <input
                            type="number"
                            value={item.value}
                            onChange={(e) =>
                              item.setValue(Math.max(0, Number(e.target.value)))
                            }
                            className="w-20 text-center border rounded-lg"
                          />
                          <button
                            type="button"
                            onClick={() => item.setValue(item.value + 1)}
                            className={buttonStyle + " " + activeButtonStyle}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Selects Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-4 rounded-xl">
                      <label className="text-gray-700 font-medium">
                        Location*
                      </label>
                      <select
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full mt-2 px-4 py-2 rounded-lg border"
                        required
                      >
                        <option value="">Select location</option>
                        <option value="Addis Ababa">Addis Ababa</option>
                        <option value="Bole">Bole</option>
                        <option value="Kirkos">Kirkos</option>
                        <option value="Yeka">Yeka</option>
                      </select>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-xl">
                      <label className="text-gray-700 font-medium">
                        House Type*
                      </label>
                      <select
                        value={houseType}
                        onChange={(e) => setHouseType(e.target.value)}
                        className="w-full mt-2 px-4 py-2 rounded-lg border"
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
                </div>
              )}

              {activeTab === "amenities" && (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {amenitiesList.map((item) => (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => {
                        setSelectedAmenities((prev) =>
                          prev.includes(item.name)
                            ? prev.filter((a) => a !== item.name)
                            : [...prev, item.name]
                        );
                      }}
                      className={`p-4 rounded-xl transition-all duration-300 ${
                        selectedAmenities.includes(item.name)
                          ? "bg-green-50 border-2 border-green-500"
                          : "bg-white border-2 border-gray-200"
                      }`}
                    >
                      <div className="flex flex-col items-center">
                        <span className="text-2xl mb-2">{item.icon}</span>
                        <span className="text-sm font-medium">{item.name}</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {activeTab === "images" && (
                <div className="space-y-6">
                  <div className="bg-gray-50 p-4 rounded-xl">
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="w-full"
                    />
                    {imageError && (
                      <p className="text-red-500 text-sm mt-2">{imageError}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {images.map((file, index) => (
                      <div key={index} className="relative">
                        <img
                          src={URL.createObjectURL(file)}
                          alt={`House ${index + 1}`}
                          className="w-full h-32 object-cover rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setImages(images.filter((_, i) => i !== index))
                          }
                          className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Fixed Bottom Save Bar */}
              <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4">
                <div className="max-w-6xl mx-auto flex justify-between items-center">
                  <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="px-6 py-2 text-gray-600 hover:text-gray-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving}
                    className={`px-8 py-3 bg-green-700 text-white rounded-lg transition-colors duration-300 ${
                      isSaving
                        ? "opacity-75 cursor-not-allowed"
                        : "hover:bg-green-600"
                    }`}
                  >
                    {isSaving ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HouseEdit;

const amenitiesList = [
  { name: "WiFi", icon: "📶" },
  { name: "Free Metad", icon: "🥞" },
  { name: "Kitchen", icon: "🍽️" },
  { name: "Parking", icon: "🚗" },
  { name: "Pool", icon: "🏊‍♂️" },
  { name: "Gym", icon: "🏋️‍♀️" },
  { name: "Air Conditioning", icon: "💨" },
  { name: "Permission to Electricities", icon: "🔌" },
  { name: "Garden", icon: "🌱" },
  { name: "Buzzer", icon: "🔔" },
  { name: "Smoke Alarm", icon: "🚨" },
  { name: "Fire Extinguisher", icon: "🧯" },
  { name: "First Aid Kit", icon: "🏥" },
];
