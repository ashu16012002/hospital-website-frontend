import { Calendar, MapPin, Clock, Users } from "lucide-react";
import { motion } from "motion/react";

const events = [
  {
    title: "Free Health Camp",
    date: "April 5, 2026",
    time: "9:00 AM - 5:00 PM",
    location: "Ahmedabad Branch",
    description: "Comprehensive health screening and consultation by our expert doctors. Free checkups including blood pressure, sugar level, and BMI measurement.",
    color: "from-blue-500 to-blue-600",
    attendees: "200+ Expected",
  },
  {
    title: "Blood Donation Camp",
    date: "April 12, 2026",
    time: "10:00 AM - 4:00 PM",
    location: "All Branches",
    description: "Join us in saving lives by donating blood. Every drop counts! All donors will receive certificates and refreshments.",
    color: "from-red-500 to-red-600",
    attendees: "500+ Expected",
  },
  {
    title: "Cancer Awareness Program",
    date: "April 20, 2026",
    time: "11:00 AM - 3:00 PM",
    location: "Mumbai Branch",
    description: "Learn about cancer prevention, early detection, and treatment options from leading oncologists. Free screening available.",
    color: "from-purple-500 to-purple-600",
    attendees: "300+ Expected",
  },
  {
    title: "Diabetes Management Workshop",
    date: "April 25, 2026",
    time: "10:00 AM - 2:00 PM",
    location: "Vadodara Branch",
    description: "Interactive workshop on diabetes management, diet planning, and lifestyle modifications led by expert diabetologists.",
    color: "from-green-500 to-green-600",
    attendees: "150+ Expected",
  },
  {
    title: "Women's Health Seminar",
    date: "May 5, 2026",
    time: "11:00 AM - 4:00 PM",
    location: "Surat Branch",
    description: "Comprehensive seminar covering women's health issues, preventive care, and wellness tips by renowned gynecologists.",
    color: "from-pink-500 to-pink-600",
    attendees: "250+ Expected",
  },
  {
    title: "World Health Day Celebration",
    date: "May 10, 2026",
    time: "9:00 AM - 6:00 PM",
    location: "All Branches",
    description: "Special health camps, free consultations, and health awareness programs across all our locations.",
    color: "from-indigo-500 to-indigo-600",
    attendees: "1000+ Expected",
  },
];

export function Events() {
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
            <h1 className="text-5xl font-bold mb-6">Events & Health Camps</h1>
            <p className="text-xl text-blue-200 max-w-3xl mx-auto">
              Participate in our community health events and awareness programs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event, index) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all border border-gray-100"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${event.color} rounded-xl flex items-center justify-center mb-4`}>
                  <Calendar className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {event.title}
                </h3>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Calendar className="w-4 h-4 text-blue-600" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4 text-blue-600" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4 text-blue-600" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Users className="w-4 h-4 text-blue-600" />
                    <span>{event.attendees}</span>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">{event.description}</p>
                <button className="w-full px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg transition-all">
                  Register Now
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
