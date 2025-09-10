import { motion } from "framer-motion";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";

function Statistics() {
  const API_BASE_URL = "http://localhost:8000/api/betlehulu";
  const USER_API_URL = `${API_BASE_URL}/User?isActive=true`;

  const { data: usersData, isLoading } = useQuery({
    queryKey: ["activeUsers"],
    queryFn: async () => {
      try {
        const response = await axios.get(USER_API_URL);
        return response.data.users;
      } catch (error) {
        console.error("Error fetching active user data:", error);
        throw error;
      }
    },
  });
  const countUsersByRole = (users, role) => {
    if (!users) return 0;
    return users.filter((user) => user.role === role).length;
  };
  const landlordCount = countUsersByRole(usersData, "landlord");
  const renterCount = countUsersByRole(usersData, "renter");

  const statistics = [
    {
      number: isLoading ? "Loading..." : `${landlordCount}+`,
      label: "Active Landlords",
    },
    {
      number: isLoading ? "Loading..." : `${renterCount}+`,
      label: "Happy Renters",
    },
    { number: "98%", label: "Satisfaction Rate" },
    { number: "24/7", label: "Support Available" },
  ];

  return (
    <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 text-white py-16 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          {statistics.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="text-5xl font-extrabold mb-2 font-['Montserrat'] tracking-tight bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
                {stat.number}
              </div>
              <div className="text-gray-200 font-['Inter'] text-lg tracking-wide">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Statistics;
