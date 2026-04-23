import { Heart, Brain, Bone, Baby, Sparkles, Users2, AlertCircle, Activity } from "lucide-react";
import { motion } from "motion/react";

const specialities = [
  { icon: Heart, name: "Cardiology", color: "from-red-500 to-pink-500" },
  { icon: Brain, name: "Neurology", color: "from-purple-500 to-indigo-500" },
  { icon: Bone, name: "Orthopedics", color: "from-blue-500 to-cyan-500" },
  { icon: Baby, name: "Pediatrics", color: "from-green-500 to-emerald-500" },
  { icon: Sparkles, name: "Dermatology", color: "from-yellow-500 to-orange-500" },
  { icon: Users2, name: "Gynecology", color: "from-pink-500 to-rose-500" },
  { icon: AlertCircle, name: "Emergency Care", color: "from-red-600 to-red-700" },
  { icon: Activity, name: "Radiology", color: "from-indigo-500 to-blue-500" },
];

export function SpecialitiesSection() {
  return (
    <section className="py-20 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-sm font-medium mb-4">
            Our Specialities
          </div>
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Medical Specialities
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Comprehensive healthcare services across multiple specialties to care for you and your family.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {specialities.map((speciality, index) => (
            <motion.div
              key={speciality.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05, duration: 0.3 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-blue-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-xl p-6 hover:shadow-xl dark:hover:shadow-gray-900 transition-all cursor-pointer group border border-gray-100 dark:border-gray-700"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${speciality.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <speciality.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {speciality.name}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
