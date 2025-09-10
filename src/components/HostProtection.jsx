import { motion } from "framer-motion";
import { FaUserShield } from "react-icons/fa";
import { BiSupport } from "react-icons/bi";
import { RiSecurePaymentLine } from "react-icons/ri";
import { MdOutlineVerified } from "react-icons/md";
function HostProtection() {
  return (
    <div className="bg-gray-50 py-20">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-4xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Host Protection
        </motion.h2>
        <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
          {[
            {
              icon: <FaUserShield className="text-green-600" />,
              text: "Property damage protection up to $1M",
            },
            {
              icon: <MdOutlineVerified className="text-green-600" />,
              text: "Liability insurance coverage",
            },
            {
              icon: <RiSecurePaymentLine className="text-green-600" />,
              text: "Secure payment processing",
            },
            {
              icon: <BiSupport className="text-green-600" />,
              text: "24/7 safety support line",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              className="flex items-center p-6 border-b border-gray-100"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="text-2xl mr-4">{item.icon}</div>
              <span className="text-gray-700">{item.text}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default HostProtection;
