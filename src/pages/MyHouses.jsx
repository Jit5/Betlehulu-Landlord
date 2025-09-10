import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import HouseCard from "../components/HouseCard";
import FilterButton from "../components/FilterButton";
import Header from "../components/Header";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { PropagateLoader } from "react-spinners";

const fetchHouses = async () => {
  try {
    const token = localStorage.getItem("token");
    const { data } = await axios.get(
      "http://localhost:8000/api/betlehulu/landlord/getMyproperties",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    console.log("successful");
    return data.data;
  } catch (error) {
    console.log("failed to fetch", error);
    return [];
  }
};

const LoadingSpinner = () => (
  <div className="absolute inset-0 flex items-center justify-center bg-gray-50 bg-opacity-75 z-50">
    <PropagateLoader color="#4f9857" size={20} />
  </div>
);

const MyHouses = () => {
  const [selectedStatus, setSelectedStatus] = useState("review");
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {
    data: houses,
    isLoading,
    isError,
    error,
  } = useQuery(["houses"], fetchHouses);

  console.log("houses", houses); // <--- move this before the filter

  const filteredHouses = houses?.filter((house) => {
    if (selectedStatus === "review") {
      return house.availability === "review";
    }
    return house.availability === selectedStatus;
  });

  if (isError) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-gray-50">
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <div className="text-red-500 text-xl font-semibold mb-2">Error</div>
          <div className="text-gray-700">{error.message}</div>
        </div>
      </div>
    );
  }

  const handleStatusChange = async (houseId, newStatus) => {
    try {
      const token = localStorage.getItem("token");
      await axios.patch(
        `http://localhost:8000/api/betlehulu/landlord/setAvaliable/${houseId}`,
        {
          availability: newStatus,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      queryClient.invalidateQueries(["houses"]);
    } catch (error) {
      console.error(
        "Failed to update status:",
        error.response?.data?.message || error.message
      );
      alert("Failed to update status. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 relative">
      <Header />
      <div className="relative">
        {isLoading && <LoadingSpinner />}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="container mx-auto px-4 py-8 mt-16"
        >
          <div className="bg-white rounded-2xl shadow-sm p-6 mb-8">
            <div className="flex flex-col sm:flex-row items-center justify-between mb-6">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
                My Houses
              </h1>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate("/AddHouse")}
                className="mt-4 sm:mt-0 bg-green-700 text-white px-6 py-2.5 rounded-full font-medium hover:bg-[#4f9758] transition-colors shadow-sm"
              >
                + Add New Property
              </motion.button>
            </div>

            <div className="flex flex-wrap gap-4">
              <FilterButton
                status="available"
                label="Available"
                selectedStatus={selectedStatus}
                onClick={() => setSelectedStatus("available")}
              />
              <FilterButton
                status="rented"
                label="Rented"
                selectedStatus={selectedStatus}
                onClick={() => setSelectedStatus("rented")}
              />
              <FilterButton
                status="review"
                label="Under Review"
                selectedStatus={selectedStatus}
                onClick={() => setSelectedStatus("review")}
              />
            </div>
          </div>

          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filteredHouses?.map((house, index) => {
              return (
                <motion.div
                  key={house._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <HouseCard
                    images={house.images}
                    title={house.title}
                    description={house.description}
                    area={house.Area}
                    price={house.price}
                    rooms={house.Rooms}
                    houseId={house._id}
                    status={house.availability}
                    location={
                      house.location?.address
                        ? house.location.address
                        : house.location || "Location not available"
                    }
                    type={house.type}
                    onStatusChange={(newStatus) =>
                      handleStatusChange(house._id, newStatus)
                    }
                  />
                </motion.div>
              );
            })}
          </motion.div>

          {filteredHouses?.length === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="text-center py-16 px-4"
            >
              <motion.div
                initial={{ y: -20 }}
                animate={{ y: 0 }}
                transition={{ type: "spring", stiffness: 100 }}
                className="bg-white rounded-xl shadow-lg p-8 max-w-md mx-auto"
              >
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{
                    duration: 0.5,
                    repeat: Infinity,
                    repeatDelay: 2,
                  }}
                  className="text-6xl mb-4"
                >
                  🏠
                </motion.div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Oops! No Properties Found
                </h3>
                <div className="text-sm text-gray-500 italic">
                  Try adjusting your filter or add a new property to get
                  started!
                </div>
              </motion.div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default MyHouses;
