import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaHome } from "react-icons/fa";
const CTAhome = () => {
  return (
    <div className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-8">Ready to Start Hosting?</h2>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              to="/LandlordRegister"
              className="bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition duration-300 inline-flex items-center"
            >
              <FaHome className="mr-2" />
              Get Started Today
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default CTAhome;
