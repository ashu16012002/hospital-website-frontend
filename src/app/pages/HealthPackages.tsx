import { Check, Calendar } from "lucide-react";
import { motion } from "motion/react";

const packages = [
  {
    name: "Basic Health Checkup",
    price: 1999,
    tests: [
      "Complete Blood Count (CBC)",
      "Blood Sugar Level (Fasting)",
      "Lipid Profile",
      "Liver Function Test",
      "Kidney Function Test",
      "Urine Analysis",
      "Doctor Consultation",
      "Health Report",
    ],
    popular: false,
  },
  {
    name: "Advanced Health Checkup",
    price: 3999,
    tests: [
      "All Basic Tests",
      "Kidney Function Test (Complete)",
      "Thyroid Profile (T3, T4, TSH)",
      "Vitamin D Test",
      "Vitamin B12 Test",
      "ECG",
      "Chest X-Ray",
      "Ultrasound Abdomen",
      "Specialist Consultation",
      "Detailed Health Report",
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
      "Stress Test",
      "Pulmonary Function Test",
      "Cardiac Markers",
      "Complete Hormonal Profile",
      "Comprehensive Health Report",
      "Follow-up Consultation",
      "Diet Plan",
    ],
    popular: false,
  },
  {
    name: "Cardiac Care Package",
    price: 5499,
    tests: [
      "ECG",
      "2D Echo",
      "TMT (Treadmill Test)",
      "Lipid Profile",
      "Cardiac Markers",
      "Blood Pressure Monitoring",
      "Cardiologist Consultation",
      "Cardiac Health Report",
    ],
    popular: false,
  },
  {
    name: "Diabetes Care Package",
    price: 2999,
    tests: [
      "HbA1c Test",
      "Fasting Blood Sugar",
      "Post Prandial Sugar",
      "Kidney Function Test",
      "Lipid Profile",
      "Urine Microalbumin",
      "Diabetologist Consultation",
      "Diabetes Management Plan",
    ],
    popular: false,
  },
  {
    name: "Women's Health Package",
    price: 4499,
    tests: [
      "Complete Blood Count",
      "Thyroid Profile",
      "Iron Studies",
      "Vitamin D & B12",
      "Pap Smear",
      "Mammography",
      "Bone Density Test",
      "Gynecologist Consultation",
      "Women's Health Report",
    ],
    popular: false,
  },
];

export function HealthPackages() {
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
            <h1 className="text-5xl font-bold mb-6">Health Packages</h1>
            <p className="text-xl text-blue-200 max-w-3xl mx-auto">
              Comprehensive health checkup packages at affordable prices
            </p>
          </motion.div>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className={`relative bg-gradient-to-br ${
                  pkg.popular
                    ? "from-blue-600 to-blue-700 text-white"
                    : "from-white to-blue-50"
                } rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all ${
                  pkg.popular ? "scale-105 border-4 border-green-400" : ""
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-green-500 text-white text-sm font-medium rounded-full">
                    Most Popular
                  </div>
                )}
                <h3
                  className={`text-2xl font-bold mb-2 ${
                    pkg.popular ? "text-white" : "text-gray-900"
                  }`}
                >
                  {pkg.name}
                </h3>
                <div className="mb-6">
                  <span
                    className={`text-4xl font-bold ${
                      pkg.popular ? "text-white" : "text-blue-600"
                    }`}
                  >
                    ₹{pkg.price.toLocaleString()}
                  </span>
                  <span
                    className={`text-sm ${
                      pkg.popular ? "text-blue-100" : "text-gray-600"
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
                          pkg.popular ? "text-green-300" : "text-green-500"
                        }`}
                      />
                      <span
                        className={`text-sm ${
                          pkg.popular ? "text-blue-50" : "text-gray-700"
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
                      ? "bg-white text-blue-600 hover:bg-blue-50"
                      : "bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:shadow-lg"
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
    </div>
  );
}
