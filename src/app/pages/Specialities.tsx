import { Heart, Brain, Bone, Baby, Sparkles, Users2, AlertCircle, Activity } from "lucide-react";
import { motion } from "motion/react";

const specialities = [
  {
    icon: Heart,
    name: "Cardiology",
    description: "Expert care for heart and cardiovascular conditions",
    services: ["ECG", "Echocardiography", "Cardiac Catheterization", "Heart Surgery"],
    color: "from-red-500 to-pink-500",
  },
  {
    icon: Brain,
    name: "Neurology",
    description: "Advanced treatment for brain and nervous system disorders",
    services: ["MRI", "CT Scan", "Neurosurgery", "Stroke Care"],
    color: "from-purple-500 to-indigo-500",
  },
  {
    icon: Bone,
    name: "Orthopedics",
    description: "Comprehensive bone, joint, and muscle care",
    services: ["Joint Replacement", "Fracture Care", "Sports Medicine", "Arthroscopy"],
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Baby,
    name: "Pediatrics",
    description: "Specialized healthcare for infants and children",
    services: ["Vaccination", "Growth Monitoring", "Pediatric Surgery", "NICU"],
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Sparkles,
    name: "Dermatology",
    description: "Expert skin, hair, and cosmetic treatments",
    services: ["Skin Care", "Hair Treatment", "Cosmetic Procedures", "Laser Therapy"],
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: Users2,
    name: "Gynecology",
    description: "Women's health and reproductive care",
    services: ["Prenatal Care", "Maternity", "Gynec Surgery", "Family Planning"],
    color: "from-pink-500 to-rose-500",
  },
  {
    icon: AlertCircle,
    name: "Emergency Care",
    description: "24/7 emergency medical services",
    services: ["Trauma Care", "Critical Care", "Ambulance", "ICU"],
    color: "from-red-600 to-red-700",
  },
  {
    icon: Activity,
    name: "Radiology",
    description: "Advanced imaging and diagnostic services",
    services: ["X-Ray", "CT Scan", "MRI", "Ultrasound"],
    color: "from-indigo-500 to-blue-500",
  },
];

export function Specialities() {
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
            <h1 className="text-5xl font-bold mb-6">Medical Specialities</h1>
            <p className="text-xl text-blue-200 max-w-3xl mx-auto">
              Comprehensive healthcare services across multiple specialties
            </p>
          </motion.div>
        </div>
      </section>

      {/* Specialities Grid */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {specialities.map((speciality, index) => (
              <motion.div
                key={speciality.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-8 shadow-md hover:shadow-2xl transition-all"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${speciality.color} rounded-xl flex items-center justify-center mb-4`}>
                  <speciality.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {speciality.name}
                </h3>
                <p className="text-gray-600 mb-4">{speciality.description}</p>
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-900">Services:</h4>
                  <ul className="space-y-1">
                    {speciality.services.map((service) => (
                      <li key={service} className="text-sm text-gray-600 flex items-center">
                        <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2" />
                        {service}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
