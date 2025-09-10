import { motion } from "framer-motion";
import { FaClipboardList } from "react-icons/fa";
import { BiSupport } from "react-icons/bi";
import { RiSecurePaymentLine } from "react-icons/ri";

function Features() {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };

  return (
    <div className="bg-white py-20">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-4xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Why Host With Us?
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <FaClipboardList className="text-4xl text-green-600" />,
              title: "Easy Setup Process",
              description:
                "List your property in minutes with our streamlined onboarding process",
            },
            {
              icon: <RiSecurePaymentLine className="text-4xl text-green-600" />,
              title: "Secure Payments",
              description: "Receive payments safely and on time, every time",
            },
            {
              icon: <BiSupport className="text-4xl text-green-600" />,
              title: "24/7 Support",
              description:
                "Access to dedicated host support whenever you need it",
            },
          ].map((feature, index) => (
            <motion.div
              key={index}
              className="bg-gray-50 rounded-xl p-8 hover:shadow-xl transition duration-300"
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Features;
