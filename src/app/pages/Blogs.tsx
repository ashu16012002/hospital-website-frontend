import { Calendar, ArrowRight, Search, User, Clock } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";

const allBlogs = [
  {
    title: "Heart Care Tips",
    description: "Learn essential tips to keep your heart healthy and prevent cardiovascular diseases. Discover lifestyle changes that can make a difference.",
    image: "https://images.unsplash.com/photo-1646441453885-86f3cbc260b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwaGVhcnQlMjBtZWRpY2FsfGVufDF8fHx8MTc3NDYyODI3NXww&ixlib=rb-4.1.0&q=80&w=1080",
    date: "March 20, 2026",
    category: "Cardiology",
    author: "Dr. Rajesh Sharma",
    readTime: "5 min read",
    content: [
      "A healthy heart is the foundation of long-term wellness. Cardiovascular diseases remain a leading cause of health issues globally, but most are preventable through lifestyle choices.",
      "**Dietary Choices**: Reduce your intake of sodium and saturated fats. Focus on heart-healthy fats found in avocados, olive oil, and nuts. Increase your intake of fiber-rich fruits and vegetables.",
      "**Physical Activity**: Aim for at least 150 minutes of moderate aerobic activity or 75 minutes of vigorous activity each week. Regular movement improves circulation and strengthens the heart muscle.",
      "**Regular Monitoring**: Keep track of your blood pressure and cholesterol levels. Early detection of high blood pressure (hypertension) can prevent serious complications.",
      "**Lifestyle Habits**: Avoid smoking and limit alcohol consumption. Manage stress through relaxation techniques like deep breathing, meditation, or yoga."
    ]
  },
  {
    title: "Diabetes Prevention",
    description: "Effective strategies and lifestyle changes to prevent and manage diabetes. Understanding risk factors and early detection methods.",
    image: "https://images.unsplash.com/photo-1599814516324-66aa0bf16425?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWFiZXRlcyUyMHByZXZlbnRpb24lMjBoZWFsdGh8ZW58MXx8fHwxNzc0NjI4Mjc1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    date: "March 18, 2026",
    category: "Endocrinology",
    author: "Dr. Priya Patel",
    readTime: "6 min read",
    content: [
      "Type 2 diabetes is largely preventable through proactive lifestyle adjustments. Understanding how your body processes sugar is the first step toward prevention.",
      "**Blood Sugar Control**: Focus on complex carbohydrates like whole grains, legumes, and non-starchy vegetables. These provide steady energy without causing sudden sugar spikes.",
      "**Weight Management**: Achieving and maintaining a healthy weight is one of the most effective ways to reduce diabetes risk. Even a 5-7% weight loss can make a significant difference.",
      "**Active Lifestyle**: Combine strength training with aerobic exercises for better insulin sensitivity. Muscle tissue uses glucose more efficiently than fat tissue.",
      "**Smart Choices**: Avoid sugary drinks and excessive processed sweets. Replace soda with water or herbal teas to significantly cut down on hidden sugar intake."
    ]
  },
  {
    title: "Healthy Lifestyle",
    description: "Discover the keys to maintaining a healthy lifestyle through balanced nutrition and exercise. Simple changes for better health.",
    image: "https://images.unsplash.com/photo-1628829706300-d1ed475bfc9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwbGlmZXN0eWxlJTIwZml0bmVzc3xlbnwxfHx8fDE3NzQ2MTA1MzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    date: "March 15, 2026",
    category: "Wellness",
    author: "Dr. Sneha Desai",
    readTime: "4 min read",
    content: [
      "A healthy lifestyle isn't about perfect choices; it's about consistent habits that support your physical and mental well-being.",
      "**Nutrition**: Eat a 'rainbow' of fruits and vegetables daily to ensure you get a wide range of vitamins and antioxidants. Practice mindful eating to better recognize hunger cues.",
      "**Sleep Hygiene**: Target 7-9 hours of quality sleep. Establish a consistent bedtime routine and limit screen time at least an hour before sleep to improve sleep quality.",
      "**Hydration**: Drink at least 8-10 glasses of water daily. Staying hydrated improves energy levels, focus, and digestion.",
      "**Mental Health**: Set boundaries for work and social media. Regularly connect with loved ones and practice gratitude to maintain a positive mental outlook."
    ]
  },
];

export function Blogs() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBlog, setSelectedBlog] = useState<typeof allBlogs[0] | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const filteredBlogs = allBlogs.filter(
    (blog) =>
      blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const openBlog = (blog: typeof allBlogs[0]) => {
    setSelectedBlog(blog);
    setIsDialogOpen(true);
  };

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
            <h1 className="text-5xl font-bold mb-6">Health Blogs & Articles</h1>
            <p className="text-xl text-blue-200 max-w-3xl mx-auto mb-8">
              Stay informed with the latest health tips and medical insights
            </p>

            {/* Search Bar */}
            <div className="max-w-xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-blue-300 focus:outline-none focus:border-green-400"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Blogs Grid */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBlogs.map((blog, index) => (
              <motion.div
                key={blog.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all group cursor-pointer"
                onClick={() => openBlog(blog)}
              >
                <div className="relative overflow-hidden h-56">
                  <ImageWithFallback
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-blue-600 text-white text-xs font-medium rounded-full">
                    {blog.category}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span>{blog.date}</span>
                    </div>
                    <span>{blog.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {blog.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">{blog.description}</p>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      openBlog(blog);
                    }}
                    className="flex items-center space-x-2 text-blue-600 font-medium hover:text-blue-700 transition-colors"
                  >
                    <span>Read More</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
          {selectedBlog && (
            <>
              <DialogHeader>
                <div className="flex items-center space-x-2 text-sm text-blue-600 mb-2">
                  <span className="px-2 py-0.5 bg-blue-50 rounded-full font-medium">{selectedBlog.category}</span>
                </div>
                <DialogTitle className="text-3xl font-bold text-gray-900">{selectedBlog.title}</DialogTitle>
                <div className="flex items-center space-x-4 text-sm text-gray-500 mt-4 pb-4 border-b border-gray-100">
                  <div className="flex items-center">
                    <User className="w-4 h-4 mr-1.5" />
                    {selectedBlog.author}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1.5" />
                    {selectedBlog.date}
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1.5" />
                    {selectedBlog.readTime}
                  </div>
                </div>
              </DialogHeader>
              
              <div className="mt-6 space-y-6">
                <div className="relative rounded-xl overflow-hidden h-64 shadow-inner">
                  <ImageWithFallback 
                    src={selectedBlog.image} 
                    alt={selectedBlog.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="prose prose-blue max-w-none text-gray-700 leading-relaxed">
                  {selectedBlog.content.map((paragraph, i) => (
                    <p key={i} className="mb-4 text-lg">
                      {paragraph.split('**').map((part, index) => 
                        index % 2 === 1 ? <strong key={index} className="text-blue-900">{part}</strong> : part
                      )}
                    </p>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-100 italic text-gray-500 text-sm">
                Disclaimer: The information provided above is for general health awareness only. Please consult our medical experts for personalized advice.
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
