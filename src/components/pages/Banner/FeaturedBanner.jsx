// components/FeaturedBanner.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaArrowRight, FaMapMarkerAlt, FaCalendarAlt, 
  FaTag, FaChevronLeft, FaChevronRight 
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

const FeaturedBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // 📌 FEATURED BANNERS - सिर्फ 4 बैनर, छोटी हाइट के लिए
  const featuredBanners = [
    {
      id: 1,
      title: "Coldplay: Music of the Spheres",
      subtitle: "World Tour 2026 - Mumbai",
      description: "Experience the magic of Coldplay live in India!",
      image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1200",
      link: "/events/coldplay-concert",
      buttonText: "Book Now",
      buttonColor: "from-purple-500 to-pink-500",
      badge: "FEATURED",
      venue: "DY Patil Stadium, Mumbai",
      date: "28-30 Mar 2026",
      price: "₹2,499",
      discount: "20% off"
    },
    {
      id: 2,
      title: "IPL 2026: MI vs CSK",
      subtitle: "Opening Ceremony & Match",
      description: "Witness the biggest rivalry of IPL!",
      image: "https://images.unsplash.com/photo-1540748013346-97a9c0e3b47c?w=1200",
      link: "/events/ipl-2026",
      buttonText: "Get Tickets",
      buttonColor: "from-orange-500 to-red-500",
      badge: "TRENDING",
      venue: "Wankhede Stadium, Mumbai",
      date: "2 Apr 2026",
      price: "₹1,999",
      discount: "30% off"
    },
    {
      id: 3,
      title: "Ed Sheeran: +-=÷× Tour",
      subtitle: "Mathematics Tour - Delhi",
      description: "Grammy-winning artist live in India!",
      image: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2a17?w=1200",
      link: "/events/ed-sheeran",
      buttonText: "Book Now",
      buttonColor: "from-green-500 to-emerald-500",
      badge: "EXCLUSIVE",
      venue: "JLN Stadium, Delhi",
      date: "15-16 Apr 2026",
      price: "₹3,999",
      discount: "15% off"
    },
    {
      id: 4,
      title: "Summer Music Festival",
      subtitle: "3 Days of Non-Stop Music",
      description: "India's biggest EDM festival!",
      image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1200",
      link: "/events/summer-fest",
      buttonText: "View Lineup",
      buttonColor: "from-purple-500 to-indigo-500",
      badge: "EARLY BIRD",
      venue: "Pune Grounds, Pune",
      date: "25-27 Jun 2026",
      price: "₹3,999",
      discount: "40% off"
    }
  ];

  // Auto slide
  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredBanners.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="mt-14 w-full bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-8">
      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-4">
        
        <div className="relative h-[280px] w-full rounded-2xl overflow-hidden shadow-2xl">
          <AnimatePresence mode="wait">
            {featuredBanners.map((banner, index) => (
              index === currentSlide && (
                <motion.div
                  key={banner.id}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0"
                >
                  {/* Banner Image */}
                  <div className="absolute inset-0">
                    <img 
                      src={banner.image} 
                      alt={banner.title}
                      className="w-full h-full object-cover"
                    />
                    {/* Gradient Overlay - कम ओपैसिटी */}
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent" />
                  </div>

                  {/* Banner Content - छोटा कंटेंट */}
                  <div className="absolute inset-0 flex items-center">
                    <div className="px-6 lg:px-10 w-full max-w-2xl">
                      {/* Badge - छोटा */}
                      <motion.span
                        initial={{ y: 10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className={`inline-block px-3 py-1 bg-gradient-to-r ${banner.buttonColor} rounded-full text-xs font-semibold text-white mb-2 shadow-lg`}
                      >
                        🔥 {banner.badge}
                      </motion.span>

                      {/* Title - छोटा */}
                      <motion.h3
                        initial={{ y: 10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-2xl lg:text-3xl font-bold text-white mb-1"
                      >
                        {banner.title}
                      </motion.h3>

                      {/* Subtitle - छोटा */}
                      <motion.h4
                        initial={{ y: 10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-sm lg:text-base text-purple-400 mb-2"
                      >
                        {banner.subtitle}
                      </motion.h4>

                      {/* Description - छोटा */}
                      <motion.p
                        initial={{ y: 10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="text-gray-300 text-sm mb-3 line-clamp-1"
                      >
                        {banner.description}
                      </motion.p>

                      {/* Event Details - एक लाइन में */}
                      <motion.div
                        initial={{ y: 10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="flex flex-wrap items-center gap-3 mb-3"
                      >
                        <div className="flex items-center text-gray-300 text-xs">
                          <FaMapMarkerAlt className="text-purple-400 mr-1 text-xs" />
                          <span className="line-clamp-1">{banner.venue}</span>
                        </div>
                        <div className="flex items-center text-gray-300 text-xs">
                          <FaCalendarAlt className="text-purple-400 mr-1 text-xs" />
                          <span>{banner.date}</span>
                        </div>
                        <div className="flex items-center text-gray-300 text-xs">
                          <FaTag className="text-purple-400 mr-1 text-xs" />
                          <span>{banner.price}</span>
                        </div>
                        <span className="px-2 py-0.5 bg-green-500/20 text-green-400 rounded-lg text-xs font-medium">
                          🎫 {banner.discount}
                        </span>
                      </motion.div>

                      {/* CTA Button - छोटा */}
                      <motion.div
                        initial={{ y: 10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.6 }}
                      >
                        <Link
                          to={banner.link}
                          className={`inline-flex items-center px-5 py-2.5 bg-gradient-to-r ${banner.buttonColor} text-white text-sm font-medium rounded-lg hover:shadow-lg hover:shadow-purple-500/30 hover:scale-105 transition-all duration-300`}
                        >
                          <span>{banner.buttonText}</span>
                          <FaArrowRight className="ml-2 text-xs" />
                        </Link>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              )
            ))}
          </AnimatePresence>

          {/* Navigation Arrows - छोटे */}
          <button
            onClick={() => setCurrentSlide((prev) => (prev - 1 + featuredBanners.length) % featuredBanners.length)}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all hover:scale-110 border border-white/20"
          >
            <FaChevronLeft className="text-sm" />
          </button>
          <button
            onClick={() => setCurrentSlide((prev) => (prev + 1) % featuredBanners.length)}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all hover:scale-110 border border-white/20"
          >
            <FaChevronRight className="text-sm" />
          </button>

          {/* Dots - छोटे */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex space-x-1.5">
            {featuredBanners.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-1.5 rounded-full transition-all ${
                  index === currentSlide 
                    ? 'w-6 bg-gradient-to-r from-purple-500 to-pink-500' 
                    : 'w-1.5 bg-white/50 hover:bg-white/80'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedBanner;