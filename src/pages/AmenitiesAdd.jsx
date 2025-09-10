import { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { useNavigate, useLocation } from "react-router-dom";
import Header from "../components/Header";
import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";
import SuccessPopup from "../components/SuccessPopup";
import AddSubAccount from "./AddSubAccount";
import { motion } from "framer-motion";
import { ThreeDots } from "react-loader-spinner";

const amenitiesList = [
  {
    name: "WiFi",
    icon: "📶",
    description: "High-speed internet",
    value: "wifi",
  },
  {
    name: "Free Metad (ምጣድ)",
    icon: "🥞",
    description: "Make your own Injera",
    value: "free Metade",
  },
  {
    name: "Kitchen",
    icon: "🍽️",
    description: "Fully equipped kitchen",
    value: "kitchen",
  },
  {
    name: "Parking",
    icon: "🚗",
    description: "Free parking on premises",
    value: "free parking on premises",
  },
  {
    name: "Pool",
    icon: "🏊‍♂️",
    description: "Private swimming pool",
    value: "pool",
  },
  {
    name: "Gym",
    icon: "🏋️‍♀️",
    description: "Fitness center access",
    value: "Gym",
  },
  {
    name: "Air Conditioning",
    icon: "💨",
    description: "Climate control",
    value: "Air conditioning",
  },
  {
    name: "Permission to Electricities",
    icon: "🔌",
    description: "You can use any electricity as long as you pay",
    value: "Permission to Electricity",
  },
  {
    name: "Garden",
    icon: "🌱",
    description: "Private garden",
    value: "Garden",
  },
  {
    name: "Buzzer",
    icon: "🔔",
    description: "Security system",
    value: "Buzzer",
  },
  {
    name: "Smoke Alarm",
    icon: "🚨",
    description: "24/7 monitoring",
    value: "smoke alarm",
  },
  {
    name: "Fire Extinguisher",
    icon: "🧯",
    description: "Easy access",
    value: "fire extinguisher",
  },
  {
    name: "First Aid Kit",
    icon: "🏥",
    description: "Emergency supplies",
    value: "first aid kit",
  },
];

const AmenityCard = ({ item, selected, onToggle }) => (
  <button
    onClick={() => onToggle(item.value)}
    className={`
        w-full p-4 rounded-xl transition-all duration-300 transform hover:scale-105
        ${
          selected
            ? "bg-gradient-to-r from-green-50 to-green-100 border-2 border-green-500 shadow-md"
            : "bg-white border-2 border-gray-200 hover:border-gray-300 hover:shadow-lg"
        }
      `}
  >
    <div className="flex flex-col items-center space-y-2">
      <span className="text-3xl mb-2">{item.icon}</span>
      <span className="font-medium text-gray-800">{item.name}</span>
      <span className="text-xs text-gray-500 text-center">
        {item.description}
      </span>
    </div>
  </button>
);

AmenityCard.propTypes = {
  item: PropTypes.shape({
    name: PropTypes.string.isRequired,
    icon: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    value: PropTypes.string.isRequired,
  }).isRequired,
  selected: PropTypes.bool.isRequired,
  onToggle: PropTypes.func.isRequired,
};

const AmenitiesAdd = () => {
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [showSubAccountModal, setShowSubAccountModal] = useState(false);
  const [hasSubAccountState, setHasSubAccountState] = useState(null);
  const [houseData, setHouseData] = useState(null);
  const [images, setImages] = useState(null);
  const [subAccountCreated, setSubAccountCreated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const {
    data: hasSubAccount,
    isLoading: isLoadingSubAccount,
    isError: isErrorSubAccount,
    refetch: refetchSubAccount,
  } = useQuery(
    ["checkSubAccount"],
    async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("Please log in to continue.");
      }

      const response = await axios.get(
        "http://localhost:8000/api/betlehulu/landlord/check/subaccountid",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log("Api response: ", response.data);
      return response.data;
    },
    {
      enabled: true,
      onSuccess: (data) => {
        setHasSubAccountState(data.status === "success"); // Correctly set based on the API response status
      },
    }
  );

  useEffect(() => {
    if (location.state) {
      setHouseData(location.state.houseData);
      setImages(location.state.images);
    }
  }, [location.state]);

    useEffect(() => {
    if (!isLoadingSubAccount && !isErrorSubAccount) {
      // Only show subaccount modal if the user doesn't have a subaccount and they haven't created it yet in this session
      setShowSubAccountModal(
        hasSubAccountState === false && !subAccountCreated
      );
    }
  }, [
    isLoadingSubAccount,
    isErrorSubAccount,
    hasSubAccountState,
    subAccountCreated,
  ]);

  const mutation = useMutation(
    async (data) => {
      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("Please log in to continue.");
      }

      try {
        const response = await axios.post(
          "http://localhost:8000/api/betlehulu/landlord/registerProp",
          data,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "multipart/form-data",
            },
          }
        );
        return response.data;
      } catch (error) {
        if (error.response) {
          const errorMessage =
            error.response.data.message || error.response.statusText;
          throw new Error(errorMessage);
        } else if (error.request) {
          throw new Error("No response from the server.");
        } else {
          throw new Error("Error setting up the request.");
        }
      }
    },
    {
        onMutate: () => {
          setIsLoading(true);
        },
      onSuccess: () => {
        console.log("Mutation success");
        setShowPopup(true);
        setIsLoading(false);
      },
      onError: (error) => {
        alert(`Error adding amenities: ${error.message}`);
        console.error("Error:", error);
        setIsLoading(false)
      },
    }
  );

  const addHouse = async () => {
    if (!houseData) {
      alert("Error: No house data found");
      return;
    }
    const formData = new FormData();
    for (const key in houseData) {
      if (key === "location") {
        formData.append("location.type", "Point");
        formData.append(
          "location.coordinates[0]",
          houseData.location.coordinates[0]
        );
        formData.append(
          "location.coordinates[1]",
          houseData.location.coordinates[1]
        );
        formData.append(
          "location.address.sefer",
          houseData.location.address.sefer
        );
        formData.append(
          "location.address.woreda",
          houseData.location.address.woreda
        );
        formData.append("location.area", houseData.location.area);
      } else if (key === "amenities") {
        houseData.amenities.forEach((amenity) => {
          formData.append("amenities", amenity);
        });
      } else if (key !== "images") {
        formData.append(key, houseData[key]);
      }
    }

    if (images && images.length > 0) {
      images.forEach((imageFile) => {
        formData.append("images", imageFile);
      });
    }
    mutation.mutate(formData);
  };

  const toggleAmenity = (value) => {
    setSelectedAmenities((prevSelected) =>
      prevSelected.includes(value)
        ? prevSelected.filter((amenity) => amenity !== value)
        : [...prevSelected, value]
    );
  };

 const handleSubmit = async () => {
    if (hasSubAccountState === false && !subAccountCreated) {
      setShowSubAccountModal(true);
    } else {
      await addHouse();
    }
  };

  const handleSuccessPopupClose = () => {
    setShowPopup(false);
      if(hasSubAccountState){
        navigate("/MyHouses")
    }else{
        navigate("/AddSubAccount")
    }
  };

  return (
    <div>
      <Header />
      <div className="min-h-screen bg-gray-50 py-12 mt-14">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4 text-gray-800">
              Customize Your Property Amenities
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Select the amenities that make your property special. You can
              always update these after publishing.
            </p>
          </div>

          <div className="mb-12 flex justify-center">
            <div className="bg-white rounded-full py-2 px-4 shadow-sm">
              <span className="text-green-600 font-medium">
                {selectedAmenities.length} amenities selected
              </span>
            </div>
          </div>

          <section className="mb-12 bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
            <h3 className="text-2xl font-bold mb-4 text-gray-800 flex items-center">
              <span className="bg-green-100 w-10 h-10 rounded-full flex items-center justify-center mr-3">
                ✨
              </span>
              Amenities
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {amenitiesList.map((item) => (
                <AmenityCard
                  key={item.name}
                  item={item}
                  selected={selectedAmenities.includes(item.value)}
                  onToggle={toggleAmenity}
                />
              ))}
            </div>
          </section>

          <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4">
            <div className="max-w-6xl mx-auto flex justify-between items-center">
              <button
                onClick={() => navigate("/AddHouse")}
                className="px-6 py-2 text-gray-600 hover:text-gray-800"
              >
                ← Back
              </button>
               <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={handleSubmit}
                disabled={isLoading}
                className={`px-8 py-3 text-white rounded-lg  transition-colors duration-300
                  ${
                    isLoading
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-gradient-to-r from-green-700 to-[#4f9758] hover:bg-gradient-to-r hover:from-green-600 hover:to-[#407848]"
                  }
                `}
              >
                {isLoading ? (
                  <div className="flex justify-center items-center">
                    <ThreeDots color="#ffffff" height={30} width={30} />
                  </div>
                ) : (
                  "Finish"
                )}
              </motion.button>
            </div>
          </div>
        </div>
      </div>
      {showSubAccountModal && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex justify-center items-center z-50">
          <div className="relative w-full max-w-md mx-auto">
            <AddSubAccount
              onClose={async (subAccountCreated) => {
                console.log(
                  "Subaccount Created in AmenitiesAdd: ",
                  subAccountCreated
                );
                setShowSubAccountModal(false);
                setSubAccountCreated(true);
                if (subAccountCreated) {
                  await addHouse();
                }
              }}
            />
          </div>
        </div>
      )}
      {showPopup && <SuccessPopup onClose={handleSuccessPopupClose} />}
    </div>
  );
};

export default AmenitiesAdd;