import { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const testimonials = [
  {
    name: "Rajesh Kumar",
    location: "Ahmedabad",
    rating: 5,
    text: "Excellent doctors and staff. The care I received was outstanding. Highly recommend this hospital to everyone!",
    treatment: "Cardiology",
  },
  {
    name: "Priya Shah",
    location: "Vadodara",
    rating: 5,
    text: "Best hospital experience I've ever had. The doctors are knowledgeable and caring. The facilities are world-class.",
    treatment: "Gynecology",
  },
  {
    name: "Amit Patel",
    location: "Surat",
    rating: 5,
    text: "Highly recommended! Professional staff, clean environment, and excellent medical care. Thank you for everything!",
    treatment: "Orthopedics",
  },
  {
    name: "Sneha Desai",
    location: "Mumbai",
    rating: 5,
    text: "The medical team here is amazing. They saved my father's life. Forever grateful for their dedication and expertise.",
    treatment: "Neurology",
  },
];

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-blue-900 to-blue-950 dark:from-gray-900 dark:to-gray-950 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 dark:bg-blue-600 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-500 dark:bg-green-600 rounded-full blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-2 bg-white/10 dark:bg-gray-800/50 text-white rounded-full text-sm font-medium mb-4">
            Testimonials
          </div>
          <h2 className="text-4xl font-bold mb-4">
            What Our Patients Say
          </h2>
          <p className="text-lg text-blue-200 dark:text-gray-400 max-w-2xl mx-auto">
            Read experiences from our satisfied patients and their families.
          </p>
        </div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-md rounded-2xl p-8 md:p-12 border border-white/20 dark:border-gray-700"
            >
              <Quote className="w-12 h-12 text-green-400 dark:text-green-300 mb-6" />
              
              <div className="flex mb-4">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 dark:text-yellow-300 fill-current" />
                ))}
              </div>

              <p className="text-xl text-white mb-6 leading-relaxed">
                "{testimonials[currentIndex].text}"
              </p>

              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-lg font-bold text-white">
                    {testimonials[currentIndex].name}
                  </h4>
                  <p className="text-blue-200 dark:text-gray-400">
                    {testimonials[currentIndex].location} • {testimonials[currentIndex].treatment}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center space-x-4 mt-8">
            <button
              onClick={prevTestimonial}
              className="w-12 h-12 bg-white/10 dark:bg-gray-800/50 hover:bg-white/20 dark:hover:bg-gray-700/70 backdrop-blur-sm rounded-full flex items-center justify-center transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex ? "bg-white w-8" : "bg-white/50 dark:bg-gray-400/50"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="w-12 h-12 bg-white/10 dark:bg-gray-800/50 hover:bg-white/20 dark:hover:bg-gray-700/70 backdrop-blur-sm rounded-full flex items-center justify-center transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
