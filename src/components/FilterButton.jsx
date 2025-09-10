// FilterButton.jsx
import { motion } from "framer-motion";
import PropTypes from "prop-types";

const FilterButton = ({ status, label, selectedStatus, onClick }) => (
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className={`px-6 py-2.5 rounded-full font-medium transition-all duration-300 shadow-sm
      ${
        selectedStatus === status
          ? "bg-gray-200 text-black shadow-green-200"
          : "bg-white text-gray-700 hover:bg-gray-50"
      }`}
    onClick={onClick}
  >
    {label}
  </motion.button>
);

FilterButton.propTypes = {
  status: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  selectedStatus: PropTypes.string.isRequired,
  onClick: PropTypes.func.isRequired,
};

FilterButton.defaultProps = {
  onClick: () => {},
};

export default FilterButton;
