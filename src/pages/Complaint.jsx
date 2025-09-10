import { useRef, useState, useEffect } from "react";
import Header from "../components/Header";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaUser, FaExclamationTriangle } from "react-icons/fa";
import PropTypes from "prop-types";
import { PropagateLoader } from "react-spinners";

const API_BASE_URL = "http://localhost:8000/api/betlehulu";

const Complaint = () => {
  const [activeTab, setActiveTab] = useState("submit");
  const Tab = ({ label, icon: Icon, isActive, onClick }) => (
    <button
      onClick={onClick}
      className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition-colors duration-200
        ${
          isActive
            ? "bg-[#4f9857] text-white"
            : "text-gray-600 hover:bg-gray-100"
        }`}
    >
      <Icon className="w-5 h-5" />
      <span>{label}</span>
    </button>
  );

  Tab.propTypes = {
    label: PropTypes.string.isRequired,
    icon: PropTypes.elementType.isRequired,
    isActive: PropTypes.bool.isRequired,
    onClick: PropTypes.func.isRequired,
  };

  return (
    <div>
      <Header />
      <ToastContainer position="top-center" />
      <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 mt-16">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8">
          <div className="flex space-x-4 mb-8">
            <Tab
              label="Submit Complaint"
              icon={FaUser}
              isActive={activeTab === "submit"}
              onClick={() => setActiveTab("submit")}
            />
            <Tab
              label="Received Complaints"
              icon={FaExclamationTriangle}
              isActive={activeTab === "received"}
              onClick={() => setActiveTab("received")}
            />
          </div>
          {activeTab === "submit" ? <ComplaintForm /> : <ReceivedComplaints />}
        </div>
      </div>
    </div>
  );
};

const ComplaintForm = () => {
  const formRef = useRef(null);
  const [selectedRenter, setSelectedRenter] = useState("");
  const [complaintType, setComplaintType] = useState("");
  const token = localStorage.getItem("token");
  const [noRentersError, setNoRentersError] = useState(false);
  const [apiError, setApiError] = useState(null);

  const { data: rentersData, isLoading } = useQuery({
    queryKey: ["renters"],
    queryFn: async () => {
      try {
        const response = await axios.get(
          `${API_BASE_URL}/landlord/getMyRenters`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        return response.data.data;
      } catch (error) {
        if (error.response && error.response.status === 404) {
          setApiError("You have no renters.");
          return [];
        } else {
          console.error("Error fetching renters:", error);
          throw error;
        }
      }
    },
    select: (data) => {
      if (!data) return [];
      return data.map((property) => property.Renter).filter(Boolean);
    },
  });

  useEffect(() => {
    if (apiError) {
      setNoRentersError(true);
    } else if (rentersData && rentersData.length === 0) {
      setNoRentersError(true);
    } else {
      setNoRentersError(false);
    }
  }, [rentersData, apiError]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (noRentersError || (rentersData && rentersData.length === 0)) {
      toast.error(
        "No renters available to submit a complaint. Please add renters first."
      );
      return;
    }

    const formData = new FormData(formRef.current);
    const data = Object.fromEntries(formData.entries());
    const previousActions = formData
      .getAll("previousActions[]")
      .filter((action) => action !== "none");

    const complaintData = {
      renterId: selectedRenter,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phoneNumber: data.phoneNumber,
      dateOfIncident: new Date(data.dateOfIncident).toISOString(),
      typeOfComplaint: complaintType,
      detailedDescription: data.description,
      previousActionsTaken: previousActions,
    };

    try {
      await axios.post(`${API_BASE_URL}/landlord/compliant`, complaintData, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      toast.success("Complaint submitted successfully!");
      formRef.current.reset();
      setSelectedRenter("");
      setComplaintType("");
    } catch (error) {
      console.error("Error submitting complaint:", error);
      toast.error(
        "Failed to submit complaint. Please check the console for more details."
      );
    }
  };

  const renters = rentersData || [];
  return (
    <div>
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-3">
          Complaint Form
        </h2>
        <p className="text-gray-600">
          Use this form to report any issues or concerns regarding your renters
        </p>
      </div>
      <form ref={formRef} onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="block font-semibold text-gray-700">
              First Name
            </label>
            <input
              type="text"
              name="firstName"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent transition-all"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="block font-semibold text-gray-700">
              Last Name
            </label>
            <input
              type="text"
              name="lastName"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent transition-all"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="block font-semibold text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent transition-all"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="block font-semibold text-gray-700">
              Phone Number
            </label>
            <input
              type="tel"
              name="phoneNumber"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent transition-all"
            />
          </div>
        </div>
        <div className="space-y-2">
          <label className="block font-semibold text-gray-700">
            Select Renter
          </label>
          {isLoading ? (
            <div>Loading renters...</div>
          ) : noRentersError ? (
            <div className="text-red-500">
              {apiError
                ? apiError
                : "No renters found. Please add renters first"}
            </div>
          ) : (
            <select
              name="renterId"
              className={`w-full px-4 py-2.5 border ${
                noRentersError ? "border-red-500" : "border-gray-300"
              } rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent transition-all`}
              required
              value={selectedRenter}
              onChange={(e) => setSelectedRenter(e.target.value)}
              disabled={noRentersError}
            >
              <option value="">Select a renter</option>
              {renters &&
                renters.map((renter) => (
                  <option key={renter._id} value={renter._id}>
                    {renter.firstName} {renter.lastName}
                  </option>
                ))}
            </select>
          )}
        </div>

        <div className="space-y-2">
          <label className="block font-semibold text-gray-700">
            Date of Incident
          </label>
          <input
            type="date"
            name="dateOfIncident"
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent transition-all"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="block font-semibold text-gray-700">
            Type of Complaint
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-all">
              <input
                type="radio"
                name="complaintType"
                value="Noise Disturbance"
                className="mr-3"
                required
                checked={complaintType === "Noise Disturbance"}
                onChange={() => setComplaintType("Noise Disturbance")}
              />
              Noise Disturbance
            </label>
            <label className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-all">
              <input
                type="radio"
                name="complaintType"
                value="Property Damage"
                className="mr-3"
                checked={complaintType === "Property Damage"}
                onChange={() => setComplaintType("Property Damage")}
              />
              Property Damage
            </label>
            <label className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-all">
              <input
                type="radio"
                name="complaintType"
                value="Unauthorized Occupants"
                className="mr-3"
                checked={complaintType === "Unauthorized Occupants"}
                onChange={() => setComplaintType("Unauthorized Occupants")}
              />
              Unauthorized Occupants
            </label>

            <label className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-all">
              <input
                type="radio"
                name="complaintType"
                value="Other"
                className="mr-3"
                checked={complaintType === "Other"}
                onChange={() => setComplaintType("Other")}
              />
              Other
            </label>
          </div>
        </div>

        <div className="space-y-2">
          <label className="block font-semibold text-gray-700">
            Detailed Description
          </label>
          <textarea
            name="description"
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent transition-all"
            rows="4"
            placeholder="Please provide specific details about the incident..."
            required
          ></textarea>
        </div>

        <div className="space-y-2">
          <label className="block font-semibold text-gray-700">
            Previous Actions Taken
          </label>
          <div className="space-y-3">
            <label className="flex items-center">
              <input
                type="checkbox"
                name="previousActions[]"
                value="Verbal Warning Given"
                className="mr-3"
              />
              Verbal Warning Given
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                name="previousActions[]"
                value="Written Notice Issued"
                className="mr-3"
              />
              Written Notice Issued
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                name="previousActions[]"
                value="No Previous Action Taken"
                className="mr-3"
              />
              No Previous Action Taken
            </label>
          </div>
        </div>

        <div className="pt-6">
          <button
            type="submit"
            className={`w-full py-3 px-6 rounded-lg transition-colors duration-200 font-semibold shadow-lg hover:shadow-xl
                    ${
                      noRentersError ||
                      (rentersData && rentersData.length === 0)
                        ? "bg-gray-400 text-gray-200 cursor-not-allowed"
                        : "bg-green-700 text-white hover:bg-green-800"
                    }`}
            disabled={
              noRentersError || (rentersData && rentersData.length === 0)
            }
          >
            Submit Complaint
          </button>
        </div>
      </form>
    </div>
  );
};

const ReceivedComplaints = () => {
  const token = localStorage.getItem("token");
  const {
    data: receivedComplaintsData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["receivedComplaints"],
    queryFn: async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/landlord/compliant`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        return response.data.data;
      } catch (error) {
        console.error("Error fetching recievd complaints:", error);
        throw error;
      }
    },
  });

  const complaints = receivedComplaintsData || [];

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-32">
        <PropagateLoader color="#4f9857" size={25} />
      </div>
    );
  }
  if (isError) {
    return (
      <div className="text-red-500">
        Failed to load complaints: {error.message}
      </div>
    );
  }

  return (
    <div className="p-8">
      <h2 className="text-2xl font-semibold mb-4">Received Complaints</h2>
      {complaints.length === 0 ? (
        <div className="text-gray-600">No complaints received.</div>
      ) : (
        complaints.map((complaint) => (
          <div
            key={complaint._id}
            className="bg-white p-4 rounded-lg shadow-md mb-4"
          >
            <h3 className="text-lg font-semibold text-gray-700">
              From: {complaint.firstName} {complaint.lastName}
            </h3>
            <p className="text-gray-600 mb-2">
              <strong>Email:</strong> {complaint.email}
            </p>
            <p className="text-gray-600 mb-2">
              <strong>Phone:</strong> {complaint.phoneNumber}
            </p>
            <p className="text-gray-600 mb-2">
              <strong>Date of Incident:</strong>{" "}
              {new Date(complaint.dateOfIncident).toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </p>
            <p className="text-gray-600 mb-2">
              <strong>Type:</strong> {complaint.typeOfComplaint}
            </p>
            <p className="text-gray-600 mb-2">
              <strong>Description:</strong> {complaint.detailedDescription}
            </p>
            <p className="text-gray-600 mb-2">
              <strong>Actions Taken:</strong>{" "}
              {complaint.previousActionsTaken.join(", ") ||
                "No Previous Actions Taken"}
            </p>
          </div>
        ))
      )}
    </div>
  );
};

export default Complaint;
