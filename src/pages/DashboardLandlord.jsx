import { useEffect, useState } from "react";
import axios from "axios";
import Header from "../components/Header";
import { useNavigate } from "react-router-dom";

function DashboardLandlord() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalProperties: 0,
    rentedHouses: 0,  // Changed from pendingPayments
    totalEarnings: "0 ETB",
  });

  const recentActivities = [
      {
          id: 1,
          type: "Payment Received",
          amount: "15,000 ETB",
          date: "2024-11-03",
          tenant: "Abebe Kebede",
      },
      {
          id: 2,
          type: "New Contract",
          property: "Bole Apartment",
          date: "2024-11-02",
          tenant: "Sara Mohammed",
      },
      {
          id: 3,
          type: "Complaint Filed",
          issue: "Water Supply",
          date: "2024-11-01",
          tenant: "Daniel Tekle",
      },
  ];

  useEffect(() => {
    // Fetch total properties
    const fetchProperties = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get(
          "http://localhost:8000/api/betlehulu/landlord/getMyproperties",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        const properties = response.data?.data || []; // Ensure properties is an array
         setStats((prevStats) => ({
            ...prevStats,
            totalProperties: properties.length || 0,
            rentedHouses: properties.filter((prop) => prop.status === "rented").length || 0,
        }));
      } catch (error) {
        console.error("Error fetching properties:", error);
      }
    };

    // Fetch total earnings
    const fetchTotalEarnings = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get(
          "http://localhost:8000/api/payment/total-landlord-summary",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        const totalPaid = response.data?.data?.totalPaid || 0;
        const overdueAmount = response.data?.data?.overdueAmount || 0;
        const totalEarnings = totalPaid + overdueAmount;
        setStats((prevStats) => ({
          ...prevStats,
          totalEarnings: `${totalEarnings} ETB`,
        }));
      } catch (error) {
        console.error("Error fetching total earnings:", error);
      }
    };

    fetchProperties();
    fetchTotalEarnings();
  }, []);

  return (
    <div>
      <Header />
      <div className="min-h-screen bg-gray-50 mt-14">
        <div className="bg-white  mx-auto px-8 sm:px-6 lg:px-16 pt-20 pb-6">
          {/* Welcome Section */}
          <div className="mb-10">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Welcome back, Landlord!
            </h1>
            <p className="text-lg text-gray-600">
              Here's what's happening with your properties
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="flex items-center">
                <div className="p-3 bg-blue-100 rounded-full">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-7 w-7 text-blue-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                    />
                  </svg>
                </div>
                <div className="ml-4">
                  <h2 className="text-sm font-medium text-gray-600 mb-1">
                    Total Properties
                  </h2>
                  <p className="text-2xl font-bold text-gray-900">
                    {stats.totalProperties}
                  </p>
                </div>
              </div>
            </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                  <div className="flex items-center">
                      <div className="p-3 bg-green-100 rounded-full">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                          </svg>
                      </div>
                      <div className="ml-4">
                          <h2 className="text-sm font-medium text-gray-600 mb-1">Rented Houses</h2>
                          <p className="text-2xl font-bold text-gray-900">{stats.rentedHouses}</p>
                      </div>
                  </div>
              </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="flex items-center">
                <div className="p-3 bg-purple-100 rounded-full">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-7 w-7 text-purple-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div className="ml-4">
                  <h2 className="text-sm font-medium text-gray-600 mb-1">
                    Total Earnings
                  </h2>
                  <p className="text-2xl font-bold text-gray-900">
                    {stats.totalEarnings}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Quick Actions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <button
                onClick={() => navigate("/Intro1")}
                type="button"
                className="p-4 bg-white text-gray-800 rounded-xl border border-gray-200 hover:bg-gray-50 hover:shadow-md transition-all font-medium"
              >
                Add New Property
              </button>
              <button
                onClick={() => navigate("/Contracts")}
                type="button"
                className="p-4 bg-white text-gray-800 rounded-xl border border-gray-200 hover:bg-gray-50 hover:shadow-md transition-all font-medium"
              >
                View Contracts
              </button>
              <button
                onClick={() => navigate("/PaymentTracking")}
                type="button"
                className="p-4 bg-white text-gray-800 rounded-xl border border-gray-200 hover:bg-gray-50 hover:shadow-md transition-all font-medium"
              >
                Track Payments
              </button>
              <button
                onClick={() => navigate("/Complaint")}
                type="button"
                className="p-4 bg-white text-gray-800 rounded-xl border border-gray-200 hover:bg-gray-50 hover:shadow-md transition-all font-medium"
              >
                Submit Complaint
              </button>
            </div>
          </div>

          {/* Recent Activities */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Recent Activities
            </h2>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Type
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Details
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Tenant
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Date
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {recentActivities.map((activity) => (
                      <tr key={activity.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {activity.type}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {activity.amount ||
                            activity.property ||
                            activity.issue}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {activity.tenant}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {activity.date}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardLandlord;