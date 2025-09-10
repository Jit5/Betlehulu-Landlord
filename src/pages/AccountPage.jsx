import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import PropTypes from "prop-types";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const API_BASE_URL = "http://localhost:8000/api/betlehulu";

const AccountPage = ({ token, onReset }) => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  const handleReset = () => {
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    if (onReset) onReset(); // Call the reset function in ProfileLandlord if it exists
  };

  const updatePasswordMutation = useMutation({
    mutationFn: async (passwordData) => {
      const response = await axios.patch(
        `${API_BASE_URL}/User/updateMyPass`,
        JSON.stringify(passwordData),
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      return response.data;
    },
    onSuccess: () => {
      toast.success("Password updated successfully!");
      setIsChangingPassword(false);
      handleReset();
    },
    onError: (error) => {
      toast.error(
        error.response?.data?.message ||
          "Failed to update password. Please try again."
      );
      setIsChangingPassword(false);
    },
  });

  const handleAccountSubmit = async (event) => {
    event.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match. Please try again.");
      return;
    }
    setIsChangingPassword(true);
    const passwordData = {
      passwordCurrent: currentPassword,
      password: newPassword,
      passwordConfirm: confirmPassword,
    };
    try {
      await updatePasswordMutation.mutateAsync(passwordData);
    } catch (error) {
      console.error("Error while updating password:", error);
    }
  };

  const togglePasswordVisibility = (field) => {
    switch (field) {
      case "current":
        setShowCurrentPassword((prev) => !prev);
        break;
      case "new":
        setShowNewPassword((prev) => !prev);
        break;
      case "confirm":
        setShowConfirmPassword((prev) => !prev);
        break;
      default:
        break;
    }
  };
  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6 text-center">Change Password</h2>
      <form
        onSubmit={handleAccountSubmit}
        className="space-y-6 max-w-md mx-auto"
      >
        <div className="relative">
          <label className="block text-gray-700 mb-2">Current Password</label>
          <input
            type={showCurrentPassword ? "text" : "password"}
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
            required
          />
          <span
            className="absolute right-3 top-9 cursor-pointer text-gray-500"
            onClick={() => togglePasswordVisibility("current")}
          >
            {showCurrentPassword ? <FaEye /> : <FaEyeSlash />}
          </span>
        </div>

        <div className="relative">
          <label className="block text-gray-700 mb-2">New Password</label>
          <input
            type={showNewPassword ? "text" : "password"}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
            required
          />
          <span
            className="absolute right-3 top-9 cursor-pointer text-gray-500"
            onClick={() => togglePasswordVisibility("new")}
          >
            {showNewPassword ? <FaEye /> : <FaEyeSlash />}
          </span>
        </div>

        <div className="relative">
          <label className="block text-gray-700 mb-2">Confirm Password</label>
          <input
            type={showConfirmPassword ? "text" : "password"}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
            required
          />
          <span
            className="absolute right-3 top-9 cursor-pointer text-gray-500"
            onClick={() => togglePasswordVisibility("confirm")}
          >
            {showConfirmPassword ? <FaEye /> : <FaEyeSlash />}
          </span>
        </div>

        <div className="flex justify-between pt-4">
          <button
            type="submit"
            className={`bg-green-700 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition duration-200 ${
              isChangingPassword ? "opacity-50 cursor-not-allowed" : ""
            }`}
            disabled={isChangingPassword}
          >
            {isChangingPassword ? (
              <span className="flex items-center">
                <svg
                  className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Updating...
              </span>
            ) : (
              "Update Account"
            )}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition duration-200"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
};

AccountPage.propTypes = {
  token: PropTypes.string.isRequired,
  onReset: PropTypes.func,
};
export default AccountPage;
