import { useState, useEffect, useMemo } from "react";
import ReusableForm from "../components/ReusableForm";
import { FaCamera, FaUserCircle } from "react-icons/fa";
import { motion } from "framer-motion";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const LandlordRegister = () => {
  const [formData, setFormData] = useState({
    firstName: null,
    lastName: null,
    username: null,
    idfrontPhoto: null,
    IdbackPhoto: null,
    photo: null,
    email: null,
    password: null,
    passwordConfirm: null,
    phoneNumber: null,
    role: "Landlord",
  });
  const [profilePreview, setProfilePreview] = useState(null);
  const [idfrontPhotoPreview, setIdfrontPhotoPreview] = useState(null);
  const [idbackPhotoPreview, setIdbackPhotoPreview] = useState(null);
  const [completionPercentage, setCompletionPercentage] = useState(0);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false); // Track submission state
  const navigate = useNavigate();

  const fields = useMemo(
    () => [
      { name: "firstName", label: "First Name", type: "text", required: true },
      { name: "lastName", label: "Last Name", type: "text", required: true },
      {
        name: "username",
        label: "Username",
        type: "text",
        required: true,
        pattern: /^\S*$/,
      },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "password", label: "Password", type: "password", required: true },
      {
        name: "passwordConfirm",
        label: "Confirm Password",
        type: "password",
        required: true,
      },
      {
        name: "phoneNumber",
        label: "Phone Number",
        type: "tel",
        required: true,
      },
      {
        name: "role",
        label: "",
        type: "hidden",
        required: false,
        value: "Landlord",
      },
    ],
    []
  );

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate required fields
    const validationErrors = Object.entries(errors).filter(
      ([_, error]) => error !== ""
    );
    if (validationErrors.length > 0) {
      toast.error("Please fix the errors before submitting.");
      return;
    }
    setIsSubmitting(true);
    const formDataToSend = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      if (value) {
        formDataToSend.append(key, value);
      }
    });
    console.log("formDataToSend:", formDataToSend);
    try {
      const response = await register(formDataToSend);
      toast.success("Registration successful!");
      setTimeout(() => {
        navigate("/login"); // Redirect to login page
      }, 2000);
    } catch (error) {
      toast.error("Registration failed! Please try again.");
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData((prevFormData) => {
      let updatedFormData = {
        ...prevFormData,
        [name]: files ? files[0] : value,
      };

      if (name === "passwordConfirm") {
        validateField(name, value, updatedFormData.password);
      } else {
        validateField(name, value);
      }
      return updatedFormData;
    });
    if (name === "idfrontPhoto" || name === "IdbackPhoto" || name === "photo") {
      if (files && files[0]) {
        if (name === "idfrontPhoto") {
          setIdfrontPhotoPreview(URL.createObjectURL(files[0]));
        } else if (name === "IdbackPhoto") {
          setIdbackPhotoPreview(URL.createObjectURL(files[0]));
        } else if (name === "photo") {
          setProfilePreview(URL.createObjectURL(files[0]));
        }
      } else {
        if (name === "idfrontPhoto") {
          setIdfrontPhotoPreview(null);
        } else if (name === "IdbackPhoto") {
          setIdbackPhotoPreview(null);
        } else if (name === "photo") {
          setProfilePreview(null);
        }
      }
    }
  };

  const validateField = (name, value, compareValue = null) => {
    setErrors((prevErrors) => {
      let error = "";
      const trimmedValue = value.trim();
      const trimmedCompareValue = compareValue ? compareValue.trim() : null;
      console.log(name, ":", trimmedValue);
      console.log("compare", ":", trimmedCompareValue);
      switch (name) {
        case "firstName":
        case "lastName":
          if (!/^[a-zA-Z]*$/.test(trimmedValue)) {
            error = "Only letters are allowed.";
          }
          break;
        case "phoneNumber":
          if (!/^[0-9]*$/.test(trimmedValue)) {
            error = "Phone number can only contain digits.";
          }
          break;
        case "email":
          if (
            !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(
              trimmedValue
            )
          ) {
            error = "Invalid email format.";
          }
          break;
        case "password":
          if (trimmedValue.length < 8) {
            error = "Password must be at least 8 characters long.";
          } else if (!/(?=.*[A-Z])/.test(trimmedValue)) {
            error = "Password must contain at least one uppercase letter.";
          } else if (!/(?=.*[0-9])/.test(trimmedValue)) {
            error = "Password must contain at least one number.";
          }
          break;
        case "passwordConfirm":
          if (trimmedValue !== trimmedCompareValue) {
            error = "Passwords do not match.";
          }
          break;
        default:
          break;
      }
      return {
        ...prevErrors,
        [name]: error,
      };
    });
  };

  useEffect(() => {
    const visibleFields = fields.filter(field => field.type !== "hidden");
    const totalFields = visibleFields.length;
    const filledFields = visibleFields.filter((field) => formData[field.name]).length;
    const percentage = totalFields > 0 ? Math.round((filledFields / totalFields) * 100) : 0;
    setCompletionPercentage(percentage);
  }, [formData, fields]);

  const register = async (formDataToSend) => {
    try {
      const response = await axios.post(
        "http://localhost:8000/api/betlehulu/User/signUp",
        formDataToSend,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      console.log(response.data); // Log the response
      return response.data;
    } catch (error) {
      console.error(
        "Error registering user:",
        error.response ? error.response.data : error
      );
      throw error; // Propagate error to be caught in handleSubmit
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-100 flex justify-center items-center p-4">
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 right-0 bg-white z-50 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Profile Completion</span>
            <span>{completionPercentage}%</span>
          </div>
          <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${completionPercentage}%` }}
              className="h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full"
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
      </div>

      {/* Main Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 lg:p-12 rounded-2xl shadow-2xl max-w-4xl w-full mx-4 mt-24"
      >
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Become a Landlord
          </h2>
          <p className="text-gray-600">Join our community of property owners</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Profile Picture */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="flex flex-col items-center"
          >
            <label
              htmlFor="photo"
              className="group relative w-40 h-40 rounded-full overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 cursor-pointer flex items-center justify-center border-4 border-white shadow-lg transition-all duration-300 hover:shadow-xl"
            >
              {profilePreview ? (
                <img
                  src={profilePreview}
                  alt="Profile Preview"
                  className="object-cover w-full h-full"
                />
              ) : (
                <FaUserCircle className="w-24 h-24 text-gray-300 group-hover:text-gray-400 transition-colors" />
              )}
              <input
                type="file"
                name="photo"
                id="photo"
                onChange={handleChange}
                accept="image/*"
                className="hidden"
              />
            </label>
            <p className="mt-4 text-gray-600 font-medium">Profile Picture</p>
            <p className="text-sm text-gray-400">Optional</p>
          </motion.div>

          {/* ID Photo Front */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="flex flex-col items-center"
          >
            <label
              htmlFor="idfrontPhoto"
              className="group relative w-40 h-40 rounded-lg overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 cursor-pointer flex items-center justify-center border-4 border-white shadow-lg transition-all duration-300 hover:shadow-xl"
            >
              {idfrontPhotoPreview ? (
                <img
                  src={idfrontPhotoPreview}
                  alt="ID Front Preview"
                  className="object-cover w-full h-full"
                />
              ) : (
                <div className="flex flex-col items-center">
                  <FaCamera className="w-12 h-12 text-gray-300 group-hover:text-gray-400 transition-colors mb-2" />
                  <span className="text-sm text-gray-400">Upload ID Front</span>
                </div>
              )}
              <input
                type="file"
                name="idfrontPhoto"
                id="idfrontPhoto"
                onChange={handleChange}
                accept="image/*"
                className="hidden"
              />
            </label>
            <p className="mt-4 text-gray-600 font-medium">ID Front Side</p>
            <p className="text-sm text-gray-400">Required</p>
          </motion.div>

          {/* ID Photo Back */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="flex flex-col items-center"
          >
            <label
              htmlFor="IdbackPhoto"
              className="group relative w-40 h-40 rounded-lg overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 cursor-pointer flex items-center justify-center border-4 border-white shadow-lg transition-all duration-300 hover:shadow-xl"
            >
              {idbackPhotoPreview ? (
                <img
                  src={idbackPhotoPreview}
                  alt="ID Back Preview"
                  className="object-cover w-full h-full"
                />
              ) : (
                <div className="flex flex-col items-center">
                  <FaCamera className="w-12 h-12 text-gray-300 group-hover:text-gray-400 transition-colors mb-2" />
                  <span className="text-sm text-gray-400">Upload ID Back</span>
                </div>
              )}
              <input
                type="file"
                name="IdbackPhoto"
                id="IdbackPhoto"
                onChange={handleChange}
                accept="image/*"
                className="hidden"
              />
            </label>
            <p className="mt-4 text-gray-600 font-medium">ID Back Side</p>
            <p className="text-sm text-gray-400">Required</p>
          </motion.div>
        </div>

        <ReusableForm
          formData={formData}
          onChange={handleChange}
          onSubmit={handleSubmit}
          fields={fields}
          errors={errors}
          submitText="Complete Registration"
          isLoading={isSubmitting}
        />
      </motion.div>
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
    </div>
  );
};

export default LandlordRegister;