import { useState } from "react";
import axios from "axios";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { PropagateLoader } from "react-spinners";
import { FaTimes, FaUser, FaImage } from "react-icons/fa";

const RentalRequests = () => {
    const [selectedRenter, setSelectedRenter] = useState(null);
    const [selectedRequest, setSelectedRequest] = useState(null);
    const token = localStorage.getItem("token");
    const queryClient = useQueryClient();

    const {
        data: requests,
        isLoading,
        isError,
        error,
    } = useQuery({
        queryKey: ["rentalRequests"],
        queryFn: async () => {
            try {
                const response = await axios.get(
                    `http://localhost:8000/api/payment/getRequest`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );
                return response.data;
            } catch (error) {
                console.error("Error fetching rental requests:", error);
                throw error;
            }
        },
    });

    const handleAcceptReject = useMutation({
        mutationFn: async ({ requestId, action }) => {
            try {
                const response = await axios.post(
                    `http://localhost:8000/api/payment/rental/request/review`,
                    {
                        requestId,
                        action,
                    },
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );
                return response.data;
            } catch (error) {
                console.error("Error handling rental request:", error);
                throw error;
            }
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["rentalRequests"] });
            toast.success("Request updated");
            setSelectedRequest(null);
            setSelectedRenter(null);
        },
        onError: (error) => {
            toast.error(
                error.response?.data?.message ||
                "Failed to update request. Please try again."
            );
        },
    });

    const handleCloseModal = () => {
        setSelectedRenter(null);
        setSelectedRequest(null);
    };

    const handleAction = async (requestId, action) => {
        try {
            await handleAcceptReject.mutateAsync({ requestId, action });
        } catch (error) {
            console.log(error);
        }
    };

    const handleRequestClick = (request) => {
        setSelectedRequest(request);
        setSelectedRenter(request.renter);
    };

    if (isLoading) {
        return (
            <div className="fixed inset-0 flex items-center justify-center bg-gray-50 bg-opacity-75 z-50">
                <PropagateLoader color="#4f9857" size={25} />
            </div>
        );
    }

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

    return (
        <div className="min-h-screen bg-gray-100">
            <ToastContainer position="top-center" />

            <div className="container mx-auto p-6 mt-14">
                <div className="bg-white shadow-lg rounded-lg p-6">
                    <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                        Rental Requests
                    </h1>

                    <div className="overflow-x-auto">
                        <div className="lg:block hidden">
                         <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th
                                        scope="col"
                                        className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                    >
                                        Renter
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                    >
                                        Request Date
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                    >
                                        House
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                    >
                                        Status
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"
                                    >
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {requests?.map((request) => (
                                    <tr
                                        key={request._id}
                                        onClick={() => handleRequestClick(request)}
                                        className="cursor-pointer hover:bg-gray-50 transition-colors duration-200"
                                    >
                                        <td
                                            className="px-4 py-4 whitespace-nowrap text-gray-700"
                                        >
                                            {`${request.renter.firstName} ${request.renter.lastName}`}
                                        </td>
                                        <td className="px-4 py-4 whitespace-nowrap text-gray-700">
                                            {new Date(request.requestDate).toLocaleDateString()}
                                        </td>
                                        <td className="px-4 py-4 whitespace-nowrap text-gray-700 capitalize">
                                            {request.property.title}
                                        </td>
                                        <td className="px-4 py-4 whitespace-nowrap text-gray-700 capitalize">
                                            {request.status}
                                        </td>
                                        <td className="px-4 py-4 whitespace-nowrap text-right font-medium">
                                            {request.status === "pending" && (
                                                <div className="flex justify-end gap-2">
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleAction(request._id, "accepted");
                                                        }}
                                                        className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors duration-200 text-sm"
                                                    >
                                                        Accept
                                                    </button>
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleAction(request._id, "rejected");
                                                        }}
                                                        className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition-colors duration-200 text-sm"
                                                    >
                                                        Reject
                                                    </button>
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                            </table>
                        </div>
                         <div className="lg:hidden block">
                            {requests?.map((request) => (
                                <div
                                    key={request._id}
                                    onClick={() => handleRequestClick(request)}
                                    className="bg-white rounded-md shadow-md p-4 mb-4 cursor-pointer hover:shadow-lg transition-shadow duration-200"
                                >
                                    <div className="flex justify-between items-center mb-2">
                                        <strong className="text-gray-800 text-sm">{`${request.renter.firstName} ${request.renter.lastName}`}</strong>
                                    <span className="text-gray-600 text-xs">
                                        {new Date(request.requestDate).toLocaleDateString()}
                                    </span>
                                    </div>
                                     <div className="flex justify-between items-center mb-2">
                                         <span className="text-gray-700 capitalize text-sm">{request.property.title}</span>
                                          <span className="text-gray-700 capitalize text-sm">{request.status}</span>
                                    </div>


                                    {request.status === "pending" && (
                                        <div className="flex justify-end gap-2 mt-2">
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleAction(request._id, "accepted");
                                                }}
                                                className="bg-green-600 text-white px-3 py-1 rounded-md hover:bg-green-700 transition-colors duration-200 text-xs"
                                            >
                                                Accept
                                            </button>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleAction(request._id, "rejected");
                                                }}
                                                className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 transition-colors duration-200 text-xs"
                                            >
                                                Reject
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            {/* Renter Modal */}
            {selectedRenter && selectedRequest && (
                <div className="fixed inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center z-50">
                    <div className="bg-white w-full max-w-lg p-6 rounded-lg shadow-xl relative">
                        <button
                            onClick={handleCloseModal}
                            className="absolute top-4 right-4 text-gray-600 hover:text-gray-800 text-2xl font-bold"
                        >
                            <FaTimes />
                        </button>
                        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <FaUser className="mr-1" /> Renter Information
                        </h2>
                        <div className="space-y-3 mb-4">
                            <p>
                                <strong>Name:</strong>{" "}
                                {`${selectedRenter.firstName} ${selectedRenter.lastName}`}
                            </p>
                            <p>
                                <strong>Email:</strong> {selectedRenter.email}
                            </p>
                            <p>
                                <strong>Phone Number:</strong> {selectedRenter.phoneNumber}
                            </p>
                             {selectedRenter.address && (
                            <p>
                                <strong>Address:</strong>
                                 {selectedRenter.address.sefer && ` Sefer: ${selectedRenter.address.sefer},` }
                                {selectedRenter.address.woreda && ` Woreda: ${selectedRenter.address.woreda}, `}
                                {selectedRenter.address.area && ` Area: ${selectedRenter.address.area}` }
                            </p>
                             )}
                        </div>
                         <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <FaImage className="mr-1" /> House Images
                        </h2>

                                <div className="flex flex-wrap gap-4">
                            {selectedRequest.property.images?.map((image, index) => (
                                <img
                                    key={index}
                                    src={image}
                                    alt={`House Image ${index + 1}`}
                                    className="w-24 h-24 object-cover rounded-md"
                                />
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default RentalRequests;