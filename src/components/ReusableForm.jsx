import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { ThreeDots } from "react-loader-spinner";
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa"; // Import eye icons

function ReusableForm({
  formData,
  onChange,
  onSubmit,
  fields,
  errors,
  submitText,
  isLoading,
}) {
  const [passwordVisible, setPasswordVisible] = useState({
    password: false,
    passwordConfirm: false,
  });

  const togglePasswordVisibility = (fieldName) => {
    setPasswordVisible((prevState) => ({
      ...prevState,
      [fieldName]: !prevState[fieldName],
    }));
  };

  return (
    <form onSubmit={onSubmit} className="space-y-6 max-w-6xl mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
        {fields.map((field) => (
          <motion.div
            key={field.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full"
          >
            <label
              className="block mb-2 text-gray-700 font-medium text-sm"
              htmlFor={field.name}
            >
              {field.label}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            <div className="relative">
              {field.type === "file" ? (
                <input
                  type={field.type}
                  name={field.name}
                  id={field.name}
                  onChange={onChange}
                  required={field.required}
                  className={`w-full px-1 py-2 bg-transparent border-b-2
                focus:outline-none focus:border-green-700 transition-colors duration-200
                ${
                  errors[field.name]
                    ? "border-red-300 bg-red-50"
                    : "border-gray-200 hover:border-gray-400"
                }`}
                  placeholder={`Enter your ${field.label.toLowerCase()}`}
                />
              ) : (
                <input
                  type={
                    field.type === "password" && passwordVisible[field.name]
                      ? "text"
                      : field.type
                  }
                  name={field.name}
                  id={field.name}
                  value={formData[field.name]}
                  onChange={onChange}
                  required={field.required}
                  className={`w-full px-1 py-2 bg-transparent border-b-2
              focus:outline-none focus:border-green-700 transition-colors duration-200
              ${
                errors[field.name]
                  ? "border-red-300 bg-red-50"
                  : "border-gray-200 hover:border-gray-400"
              }`}
                  placeholder={`Enter your ${field.label.toLowerCase()}`}
                />
              )}
              {field.type === "password" && (
                <button
                  type="button"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 focus:outline-none text-gray-500 hover:text-gray-700"
                  onClick={() => togglePasswordVisibility(field.name)}
                >
                  {passwordVisible[field.name] ? (
                    <FaEyeSlash className="w-5 h-5" />
                  ) : (
                    <FaEye className="w-5 h-5" />
                  )}
                </button>
              )}
              {errors[field.name] && (
                <p className="mt-1 text-sm text-red-500">
                  {errors[field.name]}
                </p>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.button
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        type="submit"
        disabled={isLoading}
        className={`w-full mt-8  text-white py-3 rounded-lg font-bold shadow-lg hover:shadow-xl transition-all duration-300
          ${
            isLoading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-gradient-to-r from-green-700 to-[#4f9758] hover:bg-gradient-to-r hover:from-green-600 hover:to-[#407848]"
          }
        `}
      >
        {isLoading ? (
          <div className="flex justify-center items-center">
            <ThreeDots color="#ffffff" height={30} width={30} />
          </div>
        ) : (
          submitText || "Submit"
        )}
      </motion.button>
    </form>
  );
}

ReusableForm.propTypes = {
  formData: PropTypes.object.isRequired,
  onChange: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  fields: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      type: PropTypes.string.isRequired,
      required: PropTypes.bool,
      accept: PropTypes.string,
    })
  ).isRequired,
  errors: PropTypes.object.isRequired,
  submitText: PropTypes.string,
  isLoading: PropTypes.bool,
};

export default ReusableForm;