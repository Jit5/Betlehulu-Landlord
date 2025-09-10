import { useState, useEffect } from "react";
import { FaEdit, FaCheck, FaCamera, FaUser, FaCog } from "react-icons/fa";
import axios from "axios";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { PropagateLoader } from "react-spinners";
import PropTypes from "prop-types";
import AccountPage from "./AccountPage";

const API_BASE_URL = "http://localhost:8000/api/betlehulu";

const ProfileLandlord = () => {
  const [editableField, setEditableField] = useState(null);
  const [isHoveringImage, setIsHoveringImage] = useState(false);
  const [activeTab, setActiveTab] = useState("profile");
  const [resetAccountForm, setResetAccountForm] = useState(false);

  const handleReset = () => {
    setResetAccountForm((prev) => !prev); // toggles the state to reset the form
  };

  const Tab = ({ label, icon: Icon, isActive, onClick }) => (
    <button
      onClick={onClick}
      className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition-colors duration-200
        ${
          isActive
            ? "bg-green-700 text-white"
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
  const token = localStorage.getItem("token");
  const queryClient = useQueryClient();

  const {
    data: initialProfileData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/User/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const userData = response.data.user;
        // Transform the data to match the expected format
        return {
          photo: userData.photo,
          firstName: userData.firstName || "",
          lastName: userData.lastName || "",
          email: userData.email || "",
          phoneNumber: userData.phoneNumber || "",
          address: userData.address || "",
          //dateOfBirth: userData.dateOfBirth || "",
          username: userData.username || "",
          age: userData.age || "",
        };
      } catch (error) {
        console.error("Error fetching profile data:", error);
        throw error;
      }
    },
  });

  const [profileData, setProfileData] = useState({
    photo: "https://dummyimage.com/150",
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    address: "",
    username: "",
    age: "",
  });

  useEffect(() => {
    if (initialProfileData) {
      console.log("Initial Data: ", initialProfileData);
      //  const dateOfBirth = initialProfileData.dateOfBirth ? new Date(initialProfileData.dateOfBirth).toISOString().split('T')[0] : '';
      setProfileData({
        photo: initialProfileData.photo || "https://dummyimage.com/150",
        firstName: initialProfileData.firstName || "",
        lastName: initialProfileData.lastName || "",
        email: initialProfileData.email || "",
        phoneNumber: initialProfileData.phoneNumber || "",
        address: initialProfileData.address || "",
        //  dateOfBirth: dateOfBirth || "",
        username: initialProfileData.username || "",
        age: initialProfileData.age || "",
      });
    }
  }, [initialProfileData]);

  const updateProfileMutation = useMutation({
    mutationFn: async (updatedData) => {
      try {
        const formData = new FormData();
        for (const key in updatedData) {
          if (key !== "photo") {
            formData.append(key, updatedData[key]);
          }
        }

        if (
          typeof updatedData.photo === "string" &&
          updatedData.photo.startsWith("data:")
        ) {
          // If updatedData.photo is a base64 data URL, don't send it
          console.log("Data URL was provided, not sending.");
        } else if (updatedData.photo instanceof File) {
          formData.append("photo", updatedData.photo);
        }

        const response = await axios.patch(
          `${API_BASE_URL}/User/updateMe`,
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "multipart/form-data",
            },
          }
        );
        return response.data.data;
      } catch (error) {
        console.error("Error updating profile data:", error);
        throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      toast.success("Profile updated successfully!");
    },
    onError: (error) => {
      toast.error(
        error.response?.data?.message ||
          "Failed to update profile. Please try again."
      );
    },
  });

  const calculateCompletionPercentage = () => {
    const fields = Object.keys(profileData).filter(
      (field) => field !== "photo"
    );
    const completedFields = fields.filter(
      (field) => profileData[field] && profileData[field] !== ""
    );
    return Math.round((completedFields.length / fields.length) * 100);
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "photo") {
      const file = files[0];
      console.log("File Object:", file);
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          console.log("Data URL:", reader.result);
          setProfileData({ ...profileData, photo: reader.result }); // Store the data URL
        };
        reader.readAsDataURL(file); // Initiate the file reading
      } else {
        // If no file is selected, keep the current value or reset to default
        console.log("No file was selected, set the default");
        setProfileData({ ...profileData, photo: "https://dummyimage.com/150" });
      }
    } else if (name === "fullName") {
      const [firstName, ...lastName] = value.split(" ");
      setProfileData({
        ...profileData,
        firstName,
        lastName: lastName.join(" "),
      });
    } else {
      setProfileData({ ...profileData, [name]: value });
    }
  };

  const toggleEdit = (field) => {
    setEditableField(editableField === field ? null : field);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Profile Data before submit:", profileData);
    const { photo, firstName, lastName, ...updatedData } = profileData;
    const updatedProfileData = {
      ...updatedData,
      firstName,
      lastName,
      photo, // Include photo in the updated data
    };
    try {
      await updateProfileMutation.mutateAsync(updatedProfileData);
      setEditableField(null);
    } catch (error) {
      console.error(error);
    }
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
    <div>
      <ToastContainer position="top-center" />
      <div className="min-h-screen bg-gray-100 py-8 px-4 mt-14">
        <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-lg">
          {/* Tabs */}
          <div className="bg-white p-4 rounded-lg shadow-md mb-6">
            <div className="flex space-x-4">
              <Tab
                label="Profile"
                icon={FaUser}
                isActive={activeTab === "profile"}
                onClick={() => setActiveTab("profile")}
              />
              <Tab
                label="Account"
                icon={FaCog}
                isActive={activeTab === "account"}
                onClick={() => setActiveTab("account")}
              />
            </div>
          </div>

          {/* Content */}
          <div className="bg-white shadow-lg rounded-lg">
            {activeTab === "profile" ? (
              // Profile Content
              <>
                {/* Profile Picture and Name Section */}
                <div className="p-8 flex items-center space-x-4 border-b">
                  <div
                    className="relative w-24 h-24 rounded-full overflow-hidden group"
                    onMouseEnter={() => setIsHoveringImage(true)}
                    onMouseLeave={() => setIsHoveringImage(false)}
                  >
                    <img
                      src={profileData.photo}
                      alt="Profile"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = "https://dummyimage.com/150";
                      }}
                    />
                    <label
                      className={`absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 cursor-pointer transition-opacity duration-300 ${
                        isHoveringImage ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      <FaCamera className="text-white text-xl" />
                      <input
                        type="file"
                        name="photo"
                        onChange={handleChange}
                        className="hidden"
                        accept="image/*"
                      />
                    </label>
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold">{`${profileData.firstName} ${profileData.lastName}`}</h1>
                    <p className="text-gray-500">
                      {profileData.address &&
                      typeof profileData.address === "object"
                        ? JSON.stringify(profileData.address)
                        : profileData.address}
                    </p>
                  </div>
                </div>

                {/* Profile Completion */}
                <div className="p-5 border-b text-center">
                  <h2 className="font-semibold text-gray-700 mb-2">
                    Profile Completion
                  </h2>
                  <div className="relative w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-2 bg-green-700 transition-all duration-300"
                      style={{ width: `${calculateCompletionPercentage()}%` }}
                    ></div>
                  </div>
                  <p className="mt-2 text-gray-500">
                    {calculateCompletionPercentage()}% completed
                  </p>
                </div>

                {/* Account Information Section */}
                <div className="p-8 space-y-6">
                  <h2 className="text-xl font-semibold mb-4">
                    Account Information
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="flex items-center space-x-2" key="fullName">
                      <label className="text-gray-700 font-medium w-1/4 capitalize">
                        Full Name
                      </label>
                      {editableField === "fullName" ? (
                        <input
                          type="text"
                          name="fullName"
                          value={`${profileData.firstName} ${profileData.lastName}`}
                          onChange={handleChange}
                          className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 flex-grow"
                        />
                      ) : (
                        <p className="flex-grow">
                          {profileData.firstName || profileData.lastName
                            ? `${profileData.firstName} ${profileData.lastName}`
                            : "Not provided"}
                        </p>
                      )}
                      {editableField === "fullName" ? (
                        <FaCheck
                          className="text-green-600 cursor-pointer"
                          onClick={() => toggleEdit("fullName")}
                        />
                      ) : (
                        <FaEdit
                          className="text-gray-500 cursor-pointer hover:text-green-600"
                          onClick={() => toggleEdit("fullName")}
                        />
                      )}
                    </div>
                    {Object.entries(profileData)
                      .filter(([field]) => field !== "photo")
                      .map(
                        ([field, value]) =>
                          field !== "firstName" &&
                          field !== "lastName" && (
                            <div
                              className="flex items-center space-x-2"
                              key={field}
                            >
                              <label className="text-gray-700 font-medium w-1/4 capitalize">
                                {field.replace(/([A-Z])/g, " $1")}
                              </label>
                              {editableField === field ? (
                                <input
                                  type={field === "age" ? "number" : "text"}
                                  name={field}
                                  value={value}
                                  onChange={handleChange}
                                  className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 flex-grow"
                                />
                              ) : (
                                <p className="flex-grow">
                                  {typeof value === "object"
                                    ? "File Uploaded"
                                    : value || "Not provided"}
                                </p>
                              )}
                              {editableField === field ? (
                                <FaCheck
                                  className="text-green-600 cursor-pointer"
                                  onClick={() => toggleEdit(field)}
                                />
                              ) : (
                                <FaEdit
                                  className="text-gray-500 cursor-pointer hover:text-green-600"
                                  onClick={() => toggleEdit(field)}
                                />
                              )}
                            </div>
                          )
                      )}

                    <button
                      type="submit"
                      className={`w-full bg-green-700 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition duration-200 mt-4 ${
                        updateProfileMutation.isLoading
                          ? "opacity-50 cursor-not-allowed"
                          : ""
                      }`}
                      disabled={updateProfileMutation.isLoading}
                    >
                      {updateProfileMutation.isLoading ? (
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
                        "Save Changes"
                      )}
                    </button>
                  </form>
                </div>
              </>
            ) : (
              // Account Content
              <AccountPage
                token={token}
                onReset={handleReset}
                key={resetAccountForm}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileLandlord;
