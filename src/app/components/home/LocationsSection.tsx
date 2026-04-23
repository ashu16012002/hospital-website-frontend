import { MapPin, Phone, Map } from "lucide-react";
import { motion } from "motion/react";

const locations = [
  {
    city: "Ahmedabad (Mahadev Nagar)",
    address: "Ramji Temple, Near, A-41 , Aashirwad Society, 80 feet Road, Mahadev Nagar Tekra, Ahmedabad, Gujarat 382418",
    phone: "06354325257",
  },
  {
    city: "Ahmedabad (Vastral)",
    address: "First Floor, Jay Residency, Vastral Road, opp. Mansarovar Residency, Vastral, Ahmedabad, Gujarat 382418",
    phone: "8141199742",
  },
];

export function LocationsSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-green-50 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-sm font-medium mb-4">
            Our Locations
          </div>
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Find Us Near You
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            We have multiple branches across major cities to serve you better.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {locations.map((location, index) => (
            <motion.div
              key={location.city}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md hover:shadow-xl dark:hover:shadow-gray-900 transition-all border border-gray-100 dark:border-gray-700"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 dark:from-blue-600 dark:to-blue-700 rounded-lg flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">{location.city}</h3>
              </div>
              <div className="space-y-3 mb-4">
                <p className="text-sm text-gray-600 dark:text-gray-400">{location.address}</p>
                <div className="flex items-center space-x-2 text-sm text-blue-600 dark:text-blue-400">
                  <Phone className="w-4 h-4" />
                  <span>{location.phone}</span>
                </div>
              </div>
              <button className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 dark:from-green-600 dark:to-green-700 text-white rounded-lg hover:shadow-lg transition-all">
                <Map className="w-4 h-4" />
                <span>View on Map</span>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
