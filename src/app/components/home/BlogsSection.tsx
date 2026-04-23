import { Calendar, ArrowRight, User, Clock } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";

const blogs = [
  {
    title: "Heart Care Tips",
    description: "Learn essential tips to keep your heart healthy and prevent cardiovascular diseases.",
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
    description: "Effective strategies and lifestyle changes to prevent and manage diabetes.",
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
    description: "Discover the keys to maintaining a healthy lifestyle through balanced nutrition and exercise.",
    image: "https://images.unsplash.com/photo-1628829706300-d1ed475bfc9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwbGlmZXN0eWxlJTIwZml0bmVzc3xlbnwxfHx8fDE3NzQ2MTA1MzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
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

export function BlogsSection() {
  const [selectedBlog, setSelectedBlog] = useState<typeof blogs[0] | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const openBlog = (blog: typeof blogs[0]) => {
    setSelectedBlog(blog);
    setIsDialogOpen(true);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-green-50 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-sm font-medium mb-4">
            Latest Blogs
          </div>
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Health Tips & Articles
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Stay informed with the latest health tips, medical news, and wellness advice from our experts.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <motion.div
              key={blog.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md hover:shadow-2xl dark:hover:shadow-gray-900 transition-all group cursor-pointer border border-gray-100 dark:border-gray-700"
              onClick={() => openBlog(blog)}
            >
              <div className="relative overflow-hidden h-48">
                <div className="absolute top-4 left-4 px-3 py-1 bg-blue-600 dark:bg-blue-500 text-white text-xs font-medium rounded-full">
                  {blog.category}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-3">
                  <Calendar className="w-4 h-4" />
                  <span>{blog.date}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {blog.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">{blog.description}</p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    openBlog(blog);
                  }}
                  className="flex items-center space-x-2 text-blue-600 dark:text-blue-400 font-medium hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                >
                  <span>Read More</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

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
    </section>
  );
}
