import { motion } from "framer-motion";
import entireHouse from "../assets/EntireHouse.jpg";
import singleRoom from "../assets/SingleRoom.jpg";
import condominium from "../assets/Condominium.jpg";
import apartment from "../assets/Apartment.jpg";

function PropertyTypes() {
  return (
    <div className="bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-3xl font-bold text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          What type of place can you host?
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            {
              title: "Entire House",
              description: "Perfect for families and groups",
              image: entireHouse,
              imageAlt: "Entire home property type",
            },
            {
              title: "Single Rooms",
              description: "Perfect for families and groups",
              image: singleRoom,
              imageAlt: "Entire home property type",
            },
            {
              title: "Shared Residence (Condominium)",
              description: "Perfect for families and groups",
              image: condominium,
              imageAlt: "Entire home property type",
            },
            {
              title: "Apartment",
              description: "Perfect for families and groups",
              image: apartment,
              imageAlt: "Entire home property type",
            },
          ].map((property, index) => (
            <motion.div
              key={index}
              className="rounded-xl overflow-hidden shadow-lg bg-white hover:shadow-2xl transition-shadow duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <div className={`h-48 ${property.image} relative group`}>
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>

                {/* When you have actual images, replace the div above with this img tag */}
                <img
                  src={property.image}
                  alt={property.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="font-semibold text-xl mb-3">{property.title}</h3>
                <p className="text-gray-600">{property.description}</p>
                <div className="mt-4"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PropertyTypes;
