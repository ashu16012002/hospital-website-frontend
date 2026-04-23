import { Check, Calendar } from "lucide-react";
import { motion } from "motion/react";

const packages = [
  {
    name: "Basic Health Checkup",
    price: 1999,
    tests: [
      "Complete Blood Count",
      "Blood Sugar Level",
      "Lipid Profile",
      "Liver Function Test",
      "Doctor Consultation",
    ],
    popular: false,
  },
  {
    name: "Advanced Health Checkup",
    price: 3999,
    tests: [
      "All Basic Tests",
      "Kidney Function Test",
      "Thyroid Profile",
      "Vitamin D Test",
      "ECG",
      "Specialist Consultation",
    ],
    popular: true,
  },
  {
    name: "Full Body Checkup",
    price: 6999,
    tests: [
      "All Advanced Tests",
      "CT Scan",
      "MRI Screening",
      "Cancer Markers",
      "Bone Density Test",
      "Complete Health Report",
      "Follow-up Consultation",
    ],
    popular: false,
  },
];

export function HealthPackagesSection() {
  return (
    <section className="py-20 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-sm font-medium mb-4">
            Health Packages
          </div>
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Affordable Health Checkup Packages
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Choose the right health package for you and your family at competitive prices.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className={`relative bg-gradient-to-br ${
                pkg.popular
                  ? "from-blue-600 to-blue-700 dark:from-blue-500 dark:to-blue-600 text-white"
                  : "from-blue-50 to-white dark:from-gray-800 dark:to-gray-900 border border-gray-100 dark:border-gray-700"
              } rounded-2xl p-8 shadow-lg hover:shadow-2xl dark:hover:shadow-gray-900 transition-all ${
                pkg.popular ? "scale-105" : ""
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-green-500 dark:bg-green-600 text-white text-sm font-medium rounded-full">
                  Most Popular
                </div>
              )}
              <h3
                className={`text-2xl font-bold mb-2 ${
                  pkg.popular ? "text-white" : "text-gray-900 dark:text-white"
                }`}
              >
                {pkg.name}
              </h3>
              <div className="mb-6">
                <span
                  className={`text-4xl font-bold ${
                    pkg.popular ? "text-white" : "text-blue-600 dark:text-blue-400"
                  }`}
                >
                  ₹{pkg.price.toLocaleString()}
                </span>
                <span
                  className={`text-sm ${
                    pkg.popular ? "text-blue-100 dark:text-blue-200" : "text-gray-600 dark:text-gray-400"
                  }`}
                >
                  {" "}
                  per person
                </span>
              </div>
              <ul className="space-y-3 mb-8">
                {pkg.tests.map((test) => (
                  <li key={test} className="flex items-start space-x-3">
                    <Check
                      className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                        pkg.popular ? "text-green-300 dark:text-green-200" : "text-green-500 dark:text-green-400"
                      }`}
                    />
                    <span
                      className={`text-sm ${
                        pkg.popular ? "text-blue-50 dark:text-blue-100" : "text-gray-700 dark:text-gray-300"
                      }`}
                    >
                      {test}
                    </span>
                  </li>
                ))}
              </ul>
              <button
                className={`w-full flex items-center justify-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
                  pkg.popular
                    ? "bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-gray-700"
                    : "bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-500 dark:to-blue-600 text-white hover:shadow-lg"
                }`}
              >
                <Calendar className="w-4 h-4" />
                <span>Book Now</span>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
