import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Link } from "react-router-dom";
import { PropagateLoader } from "react-spinners"; // Import the loader

const ContractList = () => {
  const fetchContracts = async () => {
    const token = localStorage.getItem("token");
    try {
      const response = await axios.get(
        "http://localhost:8000/api/betlehulu/User/mecontract/",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data;
    } catch (error) {
      if (error.response && error.response.status === 404) {
        return { contracts: [] }; // Return empty array when no contracts are found.
      }
      throw error;
    }
  };

  const {
    data: contractsData,
    isLoading,
    isError,
    error,
  } = useQuery(["contracts"], fetchContracts);

  const contracts = contractsData?.contracts || [];

  if (isLoading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-gray-50 bg-opacity-75 z-50">
        <PropagateLoader color="#4f9857" size={25} />
      </div>
    );
  }

  if (isError) {
    return <div>Error fetching contracts: {error.message}</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 mt-14">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center">
            Rental Contracts
          </h1>
          <div className="w-16 sm:w-20 h-1 bg-[#4f9758] mx-auto mt-2 rounded-full"></div>
        </div>

        {contracts.length === 0 ? (
          <div className="text-center text-gray-700">No contracts found.</div>
        ) : (
          <>
            {/* Desktop View */}
            <div className="hidden sm:block bg-white/80 backdrop-blur-sm rounded-xl shadow-xl overflow-hidden transition-all duration-300 hover:shadow-2xl border border-gray-200">
              <div className="overflow-x-auto">
                <table className="w-full whitespace-nowrap">
                  <thead>
                    <tr className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
                      <th className="px-4 sm:px-6 py-4 text-gray-600 font-semibold tracking-wider text-left">
                        Contract ID
                      </th>
                      <th className="px-4 sm:px-6 py-4 text-gray-600 font-semibold tracking-wider text-left">
                        Property
                      </th>
                      <th className="px-4 sm:px-6 py-4 text-gray-600 font-semibold tracking-wider text-left">
                        Tenant
                      </th>
                      <th className="px-4 sm:px-6 py-4 text-gray-600 font-semibold tracking-wider text-left">
                        Start Date
                      </th>
                      <th className="px-4 sm:px-6 py-4 text-gray-600 font-semibold tracking-wider text-left">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {contracts.map((contract) => (
                      <tr
                        key={contract.id}
                        className="hover:bg-gray-50/80 transition-colors duration-200"
                      >
                        <td className="px-4 sm:px-6 py-4 text-gray-700 font-medium">
                          {contract.id}
                        </td>
                        <td className="px-4 sm:px-6 py-4 text-gray-700">
                          {contract.propertyAddress}
                        </td>
                        <td className="px-4 sm:px-6 py-4 text-gray-700">
                          {contract.tenantName}
                        </td>
                        <td className="px-4 sm:px-6 py-4 text-gray-700">
                          {new Date(contract.startDate).toLocaleDateString(
                            "en-US",
                            {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            }
                          )}
                        </td>
                        <td className="px-4 sm:px-6 py-4">
                          <Link
                            to={`/FinalContract/${contract.id}`}
                            className="text-[#4f9758] hover:text-[#3d7644] font-medium inline-flex items-center gap-2 hover:translate-x-1 transition-all duration-200"
                          >
                            <span>View Contract</span>
                            <svg
                              className="w-4 h-4"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M9 5l7 7-7 7"
                              />
                            </svg>
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile View */}
            <div className="sm:hidden space-y-4">
              {contracts.map((contract) => (
                <div
                  key={contract.id}
                  className="bg-white/80 backdrop-blur-sm rounded-xl shadow-md p-4 border border-gray-200"
                >
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <div className="font-medium text-gray-900">
                        {contract.id}
                      </div>
                      <Link
                        to={`/SignContract/${contract.id}`}
                        className="text-[#4f9758] text-sm hover:text-[#3d7644] font-medium inline-flex items-center gap-1"
                      >
                        View
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </Link>
                    </div>
                    <div className="text-sm text-gray-600">
                      <div className="flex justify-between py-1 border-b border-gray-100">
                        <span>Property:</span>
                        <span className="font-medium text-gray-900">
                          {contract.propertyAddress}
                        </span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-gray-100">
                        <span>Tenant:</span>
                        <span className="font-medium text-gray-900">
                          {contract.tenantName}
                        </span>
                      </div>
                      <div className="flex justify-between py-1">
                        <span>Start Date:</span>
                        <span className="font-medium text-gray-900">
                          {new Date(contract.startDate).toLocaleDateString(
                            "en-US",
                            {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            }
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ContractList;
