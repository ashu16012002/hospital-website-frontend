import { TrendingUp, FileText, Users, Calendar } from "lucide-react";
import { motion } from "motion/react";

export function InvestorRelations() {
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
            <h1 className="text-5xl font-bold mb-6">Investor Relations</h1>
            <p className="text-xl text-blue-200 max-w-3xl mx-auto">
              Building trust through transparency and excellence in healthcare
            </p>
          </motion.div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Welcome to Healthcare Investors
              </h2>
              <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                With 25+ years of excellence in healthcare delivery, we continue to grow and expand our services across multiple cities. Our commitment to quality healthcare and patient satisfaction drives our success.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                We believe in transparent communication with our stakeholders and are committed to creating long-term value for our investors through sustainable growth and operational excellence.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-6"
            >
              {[
                { label: "Revenue Growth", value: "25% YoY" },
                { label: "Patient Satisfaction", value: "95%" },
                { label: "Bed Occupancy", value: "85%" },
                { label: "Market Share", value: "Leading" },
              ].map((stat) => (
                <div key={stat.label} className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl shadow-md">
                  <div className="text-3xl font-bold text-blue-600 mb-2">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Investor Resources
            </h2>
            <p className="text-lg text-gray-600">
              Access important documents and information
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: FileText, title: "Annual Reports", desc: "View our yearly performance" },
              { icon: TrendingUp, title: "Financial Results", desc: "Quarterly earnings & results" },
              { icon: Calendar, title: "Event Calendar", desc: "Upcoming investor events" },
              { icon: Users, title: "Corporate Governance", desc: "Board & management info" },
            ].map((resource, index) => (
              <motion.div
                key={resource.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all cursor-pointer"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mb-4">
                  <resource.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{resource.title}</h3>
                <p className="text-sm text-gray-600">{resource.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Investor Contact
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            For investor inquiries, please contact our Investor Relations team
          </p>
          <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-8 shadow-md">
            <p className="text-gray-700 mb-2"><strong>Email:</strong> investors@healthcare.com</p>
            <p className="text-gray-700 mb-2"><strong>Phone:</strong> +91-XXX-XXX-XXXX</p>
            <p className="text-gray-700"><strong>Address:</strong> Corporate Office, Healthcare Avenue, Ahmedabad</p>
          </div>
        </div>
      </section>
    </div>
  );
}
