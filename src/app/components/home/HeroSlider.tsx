import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Calendar, Search } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import hospitalCover from "@/assets/hospital_cover.png";

const slides = [
  {
    image: hospitalCover,
    title: "Shanti Multispeciality Hospital",
    subtitle: "Excellence in Healthcare, Compassion in Living",
    tagline: "Advanced Technology • Experienced Doctors • 24/7 Care",
  },
  {
    image: "https://images.unsplash.com/photo-1589104759909-e355f8999f7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwdGVhbSUyMGRvY3RvcnMlMjBncm91cHxlbnwxfHx8fDE3NzQ2MjgyNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Expert Medical Team",
    subtitle: "120+ Specialist Doctors at Your Service",
    tagline: "Experience • Care • Trust",
  },
  {
    image: "https://images.unsplash.com/photo-1579684288452-b334934f845f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcGVyYXRpb24lMjB0aGVhdHJlJTIwc3VyZ2VyeSUyMHJvb218ZW58MXx8fHwxNzc0NjI4MjcyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "State-of-the-Art Facilities",
    subtitle: "Advanced Medical Equipment & Technology",
    tagline: "Innovation • Precision • Care",
  },
];

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative h-[600px] overflow-hidden bg-gray-900">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0"
        >
          <ImageWithFallback
            src={slides[currentSlide].image}
            alt={slides[currentSlide].title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-900/40 dark:from-gray-900/90 dark:to-gray-900/60" />

          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="max-w-2xl"
              >
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
                  {slides[currentSlide].title}
                </h1>
                <p className="text-2xl md:text-3xl text-blue-100 dark:text-gray-300 mb-3">
                  {slides[currentSlide].subtitle}
                </p>
                <p className="text-lg text-green-300 dark:text-green-400 mb-8">
                  {slides[currentSlide].tagline}
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => document.getElementById('doctors')?.scrollIntoView({ behavior: 'smooth' })}
                    className="flex items-center justify-center space-x-2 px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-500 dark:to-blue-600 text-white rounded-lg hover:shadow-xl transition-all"
                  >
                    <Calendar className="w-5 h-5" />
                    <span className="font-medium">Book Appointment</span>
                  </button>
                  <button
                    onClick={() => document.getElementById('doctors')?.scrollIntoView({ behavior: 'smooth' })}
                    className="flex items-center justify-center space-x-2 px-8 py-3 bg-white dark:bg-gray-800 text-blue-900 dark:text-blue-400 rounded-lg hover:shadow-xl transition-all"
                  >
                    <Search className="w-5 h-5" />
                    <span className="font-medium">Find Doctor</span>
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 dark:bg-gray-800/50 hover:bg-white/30 dark:hover:bg-gray-700/70 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 dark:bg-gray-800/50 hover:bg-white/30 dark:hover:bg-gray-700/70 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${index === currentSlide ? "bg-white w-8" : "bg-white/50 dark:bg-gray-400/50"
              }`}
          />
        ))}
      </div>
    </div>
  );
}