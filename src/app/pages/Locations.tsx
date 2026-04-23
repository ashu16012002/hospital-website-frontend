import { MapPin, Phone, Map, Clock, Mail } from "lucide-react";
import { motion } from "motion/react";

const locations = [
  {
    city: "Ahmedabad (Mahadev Nagar Branch)",
    address: "Ramji Temple, Near, A-41 , Aashirwad Society, 80 feet Road, Mahadev Nagar Tekra, Ahmedabad, Gujarat 382418",
    phone: "06354325257",
    email: "mahadevnagar@shantihospital.com",
    hours: "24/7 Emergency Services",
    facilities: ["500 Beds", "24/7 Emergency", "ICU", "Operation Theatres"],
  },
  {
    city: "Ahmedabad (Vastral Branch)",
    address: "First Floor, Jay Residency, Vastral Road, opp. Mansarovar Residency, Vastral, Ahmedabad, Gujarat 382418",
    phone: "8141199742",
    email: "vastral@shantihospital.com",
    hours: "24/7 Emergency Services",
    facilities: ["300 Beds", "24/7 Emergency", "ICU", "Diagnostic Center"],
  },
];

export function Locations() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-blue-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-5xl font-bold mb-6">Our Locations</h1>
            <p className="text-xl text-blue-200 max-w-3xl mx-auto">
              Find us near you - Multiple branches across major cities
            </p>
          </motion.div>
        </div>
      </section>

      {/* Locations Grid */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {locations.map((location, index) => (
              <motion.div
                key={location.city}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-8 shadow-md hover:shadow-2xl transition-all"
              >
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                    <MapPin className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">{location.city}</h3>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-600">{location.address}</p>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    <a href={`tel:${location.phone}`} className="text-blue-600 hover:text-blue-700">
                      {location.phone}
                    </a>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    <a href={`mailto:${location.email}`} className="text-blue-600 hover:text-blue-700">
                      {location.email}
                    </a>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Clock className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    <span className="text-gray-600">{location.hours}</span>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-3">Facilities:</h4>
                  <div className="flex flex-wrap gap-2">
                    {location.facilities.map((facility) => (
                      <span
                        key={facility}
                        className="px-3 py-1 bg-blue-100 text-blue-600 text-sm rounded-full"
                      >
                        {facility}
                      </span>
                    ))}
                  </div>
                </div>

                <button className="w-full mt-6 flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:shadow-lg transition-all">
                  <Map className="w-5 h-5" />
                  <span>View on Map</span>
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
