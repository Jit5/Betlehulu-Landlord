import PropTypes from "prop-types";

const SuccessPopup = ({ onClose }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-96">
        <h3 className="text-lg font-semibold text-gray-800">Success! 🎉</h3>
        <p className="mt-4 text-gray-800">
          You have successfully completed the process! If your house is
          verified, it will be posted within 3 days.
        </p>
        <p></p>
        <div className="mt-6 flex justify-center space-x-4">
          <button
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

SuccessPopup.propTypes = {
  onClose: PropTypes.func.isRequired,
};
export default SuccessPopup;
