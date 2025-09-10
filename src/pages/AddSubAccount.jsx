import { useState, useEffect } from "react";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { PropagateLoader } from "react-spinners";
import { toast, ToastContainer } from "react-toastify";
import PropTypes from "prop-types";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ThreeDots } from "react-loader-spinner";

const AddSubAccount = ({ onClose }) => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [bank, setBank] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [banks, setBanks] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Fetch banks using react-query
  const {
    data: banksData,
    isLoading: isLoadingBanks,
    isError: isErrorBanks,
  } = useQuery(["banks"], async () => {
    const response = await axios.get(
      "http://localhost:8000/api/payment/banks",
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
    return response.data.data.data;
  });

  useEffect(() => {
    if (banksData) {
      setBanks(banksData);
    }
  }, [banksData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const subAccountData = {
        firstName,
        lastName,
        email,
        phoneNumber,
        bankAccount: accountNumber,
        bankCode: bank,
      };
      console.log("Sub Account Data:", subAccountData);
      const token = localStorage.getItem("token");
      console.log("Token:", token);
      const response = await axios.post(
        "http://localhost:8000/api/betlehulu/landlord/createSubAccount",
        subAccountData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log("Server response: ", response);

      if (response.data.status === "success") {
        console.log("Before Toast");
        toast.success("Account Created Successfully");
        console.log("After Toast");
        if (onClose) {
          onClose(true);
        }
        console.log("Before navigation");
        setTimeout(() => {
          navigate("/MyHouses");
          console.log("After Navigation");
        }, 500);
      } else {
        toast.error("Failed to create account");
        if (onClose) {
          onClose(false);
        }
        console.log("Sub Account creation Failed");
      }
    } catch (err) {
      console.log("Error in catch: ", err);
      console.error(err);
      toast.error("An error occurred while creating the sub-account.");
      if (onClose) {
        onClose(false);
      }
    } finally {
      setLoading(false);
      console.log("Finally was called");
    }
  };

  if (isLoadingBanks) {
    return (
      <div className="flex justify-center items-center h-screen">
        <PropagateLoader color="#36d7b7" loading={true} />
      </div>
    );
  }

  if (isErrorBanks) {
    return (
      <div className="flex justify-center items-center h-screen text-red-500">
        Error loading banks.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-6 flex flex-col justify-center sm:py-12">
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      <div className="relative py-3 sm:max-w-xl sm:mx-auto">
        <div className="absolute inset-0 bg-gradient-to-r from-green-300 to-green-600 shadow-lg transform -skew-y-6 sm:skew-y-0 sm:-rotate-6 sm:rounded-3xl"></div>
        <div className="relative px-4 py-10 bg-white shadow-lg sm:rounded-3xl sm:p-20">
          <div className="max-w-md mx-auto">
            <div className="text-center mb-8">
              <svg
                className="mx-auto h-12 w-12 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4m4-4a2 2 0 012 2v4a2 2 0 01-2 2m-2-1a2 2 0 11-4 0 2 2 0 014 0z"
                ></path>
              </svg>
              <h1 className="text-2xl font-semibold text-gray-800 mt-2">
                Create Payment Sub-Account
              </h1>
              <p className="mt-2 text-gray-600 text-sm">
                Enter the sub-account information to link to your payment
                system.
              </p>
            </div>
            <div className="divide-y divide-gray-200">
              <div className="py-8 text-base leading-6 space-y-4 text-gray-700 sm:text-lg sm:leading-7">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-full">
                      <label className="text-gray-700">First Name</label>
                      <input
                        type="text"
                        className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        required
                      />
                    </div>
                    <div className="w-full">
                      <label className="text-gray-700">Last Name</label>
                      <input
                        type="text"
                        className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-gray-700">Account Number</label>
                    <input
                      type="text"
                      className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm"
                      value={accountNumber}
                      onChange={(e) => setAccountNumber(e.target.value)}
                      required
                    />
                  </div>

                  <div>
                    <label className="text-gray-700">Bank</label>
                    <select
                      className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm"
                      value={bank}
                      onChange={(e) => setBank(e.target.value)}
                      required
                    >
                      <option value="">Select a bank</option>
                      {banks.map((bankItem) => (
                        <option key={bankItem.id} value={bankItem.id}>
                          {bankItem.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-gray-700">Email</label>
                    <input
                      type="email"
                      className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div>
                    <label className="text-gray-700">Phone Number</label>
                    <input
                      type="tel"
                      className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      required
                    />
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    type="submit"
                    disabled={loading}
                    className={`w-full mt-8  text-white py-3 rounded-lg font-bold shadow-lg hover:shadow-xl transition-all duration-300
          ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-gradient-to-r from-green-700 to-[#4f9758] hover:bg-gradient-to-r hover:from-green-600 hover:to-[#407848]"
          }
        `}
                  >
                    {loading ? (
                      <div className="flex justify-center items-center">
                        <ThreeDots color="#ffffff" height={30} width={30} />
                      </div>
                    ) : (
                      "Create Account"
                    )}
                  </motion.button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

AddSubAccount.propTypes = {
  onClose: PropTypes.func.isRequired,
};

export default AddSubAccount;
