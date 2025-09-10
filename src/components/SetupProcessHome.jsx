import { motion } from "framer-motion";

function SetupProcessHome() {
  return (
    <div className="bg-white py-20">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-4xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Start hosting easily with our setup process
        </motion.h2>

        <div className="relative">
          {/* Decorative Profile Circles */}
          <div className="absolute w-full h-full">
            {[
              { top: "10%", left: "20%", size: "48px", delay: 0.2 },
              { top: "20%", left: "75%", size: "56px", delay: 0.3 },
              { top: "50%", left: "15%", size: "40px", delay: 0.4 },
              { top: "60%", left: "80%", size: "44px", delay: 0.5 },
              { top: "30%", left: "30%", size: "52px", delay: 0.6 },
              { top: "40%", left: "70%", size: "48px", delay: 0.7 },
            ].map((circle, index) => (
              <motion.div
                key={index}
                className="absolute rounded-full overflow-hidden shadow-lg"
                style={{
                  top: circle.top,
                  left: circle.left,
                  width: circle.size,
                  height: circle.size,
                }}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: circle.delay }}
              >
                <div className="w-full h-full bg-gradient-to-br from-green-100 to-green-200" />
              </motion.div>
            ))}
          </div>

          {/* Central Phone Display */}
          <div className="flex justify-center items-center">
            <motion.div
              className="relative w-[300px] h-[600px] bg-white rounded-[3rem] shadow-2xl border-8 border-gray-800"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="absolute top-0 w-1/2 h-[30px] bg-gray-800 left-1/4 rounded-b-xl"></div>
              <div className="p-4 h-full bg-gray-50 rounded-[2.3rem] overflow-hidden">
                <div className="text-center pt-8">
                  <h3 className="text-xl font-semibold mb-4">
                    Host Setup Process
                  </h3>
                  <div className="space-y-4">
                    <div className="bg-white p-4 rounded-lg shadow">
                      <p className="text-sm">1. Create your listing</p>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow">
                      <p className="text-sm">2. Set your pricing</p>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow">
                      <p className="text-sm">3. Welcome your guests</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          {[
            {
              title: "Set up your listing",
              description: "Add photos, details, and set your price in minutes",
            },
            {
              title: "Welcome your first guest",
              description: "Get bookings from verified guests worldwide",
            },
            {
              title: "Start earning",
              description: "Receive payments securely for every stay",
            },
          ].map((step, index) => (
            <motion.div
              key={index}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SetupProcessHome;
