import { Calendar, MapPin, Clock } from "lucide-react";
import { motion } from "motion/react";

const events = [
  {
    title: "Free Health Camp",
    date: "April 5, 2026",
    time: "9:00 AM - 5:00 PM",
    location: "Ahmedabad Branch",
    description: "Comprehensive health screening and consultation by our expert doctors.",
    color: "from-blue-500 to-blue-600",
  },
  {
    title: "Blood Donation Camp",
    date: "April 12, 2026",
    time: "10:00 AM - 4:00 PM",
    location: "All Branches",
    description: "Join us in saving lives by donating blood. Every drop counts!",
    color: "from-red-500 to-red-600",
  },
  {
    title: "Cancer Awareness Program",
    date: "April 20, 2026",
    time: "11:00 AM - 3:00 PM",
    location: "Mumbai Branch",
    description: "Learn about cancer prevention, early detection, and treatment options.",
    color: "from-purple-500 to-purple-600",
  },
];

export function EventsSection() {
  return (
    <section className="py-20 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-sm font-medium mb-4">
            Upcoming Events
          </div>
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Hospital Events & Camps
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Participate in our community health events and awareness programs.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-blue-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-xl p-6 shadow-md hover:shadow-xl dark:hover:shadow-gray-900 transition-all border border-gray-100 dark:border-gray-700"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${event.color} rounded-xl flex items-center justify-center mb-4`}>
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                {event.title}
              </h3>
              <div className="space-y-2 mb-4">
                <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                  <Calendar className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                  <Clock className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                  <MapPin className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>{event.location}</span>
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-4">{event.description}</p>
              <button className="w-full px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-500 dark:to-blue-600 text-white rounded-lg hover:shadow-lg transition-all">
                Register Now
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
