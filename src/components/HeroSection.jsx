import { motion } from "framer-motion";
import { FaHome } from "react-icons/fa";
import { Link } from "react-router-dom";

function HeroSection() {
  return (
    <div
      className="relative min-h-[80vh] flex items-center"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          <motion.div
            className="lg:w-1/2 mb-10 lg:mb-0 text-white"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-2xl lg:text-5xl font-bold mb-6">
              Start Hosting Your House
            </h1>
            <p className="text-xl lg:text-2xl mb-8">
              Turn your property into income. Earn up to $3,000 per month by
              sharing your space.
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/LandlordRegister"
                className="bg-green-700 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition duration-300 inline-flex items-center"
              >
                <FaHome className="mr-2" />
                Become a Host
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default HeroSection;
