// components/EventInCity.jsx
import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import Slider from 'react-slick';
import { 
  FaMapMarkerAlt, FaArrowRight, FaChevronLeft, 
  FaChevronRight, FaCalendarAlt, FaTicketAlt,
  FaStar, FaFire
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

// Import slick carousel styles
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const EventInCity = () => {
  const sliderRef = useRef(null);

  // 📌 POPULAR CITIES WITH EVENT DATA
  const cities = [
    {
      id: 1,
      name: "Mumbai",
      eventCount: "2,450+",
      image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800",
      color: "from-purple-500 to-pink-500",
      lightColor: "bg-purple-500/10",
      textColor: "text-purple-400",
      borderColor: "border-purple-500/30",
      popularEvents: ["Coldplay Concert", "IPL 2026", "Comedy Night"],
      link: "/city/mumbai"
    },
    {
      id: 2,
      name: "Delhi",
      eventCount: "3,200+",
      image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800",
      color: "from-orange-500 to-red-500",
      lightColor: "bg-orange-500/10",
      textColor: "text-orange-400",
      borderColor: "border-orange-500/30",
      popularEvents: ["Ed Sheeran", "Tech Summit", "Food Festival"],
      link: "/city/delhi"
    },
    {
      id: 3,
      name: "Bangalore",
      eventCount: "2,800+",
      image: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=800",
      color: "from-blue-500 to-cyan-500",
      lightColor: "bg-blue-500/10",
      textColor: "text-blue-400",
      borderColor: "border-blue-500/30",
      popularEvents: ["AI Workshop", "Startup Meet", "Music Fest"],
      link: "/city/bangalore"
    },
    {
      id: 4,
      name: "Pune",
      eventCount: "1,900+",
      image: "https://images.unsplash.com/photo-1626014302036-36bb2840d6e9?w=800",
      color: "from-green-500 to-emerald-500",
      lightColor: "bg-green-500/10",
      textColor: "text-green-400",
      borderColor: "border-green-500/30",
      popularEvents: ["Sunburn", "Comedy Show", "Wine Festival"],
      link: "/city/pune"
    },
    {
      id: 5,
      name: "Chennai",
      eventCount: "2,100+",
      image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800",
      color: "from-yellow-500 to-amber-500",
      lightColor: "bg-yellow-500/10",
      textColor: "text-yellow-400",
      borderColor: "border-yellow-500/30",
      popularEvents: ["Film Festival", "Cricket Match", "Dance Show"],
      link: "/city/chennai"
    },
    {
      id: 6,
      name: "Kolkata",
      eventCount: "1,700+",
      image: "https://images.unsplash.com/photo-1558433952-5e462e179b3a?w=800",
      color: "from-pink-500 to-rose-500",
      lightColor: "bg-pink-500/10",
      textColor: "text-pink-400",
      borderColor: "border-pink-500/30",
      popularEvents: ["Durga Puja", "Book Fair", "Theater Fest"],
      link: "/city/kolkata"
    },
    {
      id: 7,
      name: "Hyderabad",
      eventCount: "1,850+",
      image: "https://images.unsplash.com/photo-1616222582011-3dab4c7f8d6e?w=800",
      color: "from-indigo-500 to-purple-500",
      lightColor: "bg-indigo-500/10",
      textColor: "text-indigo-400",
      borderColor: "border-indigo-500/30",
      popularEvents: ["Biryani Fest", "Tech Meet", "Concert"],
      link: "/city/hyderabad"
    },
    {
      id: 8,
      name: "Ahmedabad",
      eventCount: "1,550+",
      image: "https://images.unsplash.com/photo-1619861365526-2b45fb8b96ce?w=800",
      color: "from-red-500 to-orange-500",
      lightColor: "bg-red-500/10",
      textColor: "text-red-400",
      borderColor: "border-red-500/30",
      popularEvents: ["Navratri", "Food Fest", "Business Summit"],
      link: "/city/ahmedabad"
    }
  ];

  // 🎠 SLICK SLIDER SETTINGS
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    pauseOnHover: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          dots: true
        }
      }
    ]
  };

  return (
    <section className="w-full bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-12 relative overflow-hidden">
      
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-pink-600/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl" />
        <div 
          className="absolute inset-0 opacity-5"
          style={{ 
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.1) 1px, transparent 0)',
            backgroundSize: '24px 24px'
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            {/* Animated Icon */}
            <motion.div
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 5, 0],
                y: [0, -5, 0]
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl blur-lg opacity-60" />
              <div className="relative w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-xl">
                <FaMapMarkerAlt className="text-white text-xl" />
              </div>
            </motion.div>
            
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold text-white flex items-center">
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Events in Your City
                </span>
              </h2>
              <p className="text-sm text-gray-400 mt-1 flex items-center">
                <FaFire className="text-orange-400 mr-1 text-xs" />
                <span className="text-purple-400 font-semibold">8+ cities</span>
                <span className="mx-1">•</span>
                <span className="text-pink-400 font-semibold">15,000+ events</span>
                <span className="mx-1">•</span>
                <span className="text-gray-400">near you</span>
              </p>
            </div>
          </div>

          {/* Custom Navigation */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => sliderRef.current?.slickPrev()}
              className="w-9 h-9 bg-white/5 hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 border border-white/10 hover:border-transparent"
            >
              <FaChevronLeft className="text-sm" />
            </button>
            <button
              onClick={() => sliderRef.current?.slickNext()}
              className="w-9 h-9 bg-white/5 hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 border border-white/10 hover:border-transparent"
            >
              <FaChevronRight className="text-sm" />
            </button>
            <Link 
              to="/cities" 
              className="hidden lg:flex items-center space-x-2 px-5 py-2 bg-white/5 hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 rounded-lg transition-all duration-300 border border-white/10 hover:border-transparent group"
            >
              <span className="text-xs font-medium text-gray-300 group-hover:text-white">
                All Cities
              </span>
              <FaArrowRight className="text-[10px] text-gray-400 group-hover:text-white group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* 🏙️ CITY SLIDER */}
        <div className="relative px-1">
          <Slider ref={sliderRef} {...settings} className="city-slider">
            {cities.map((city) => (
              <div key={city.id} className="px-2">
                <Link to={city.link}>
                  <motion.div
                    whileHover={{ y: -6, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="group relative bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden hover:border-transparent transition-all duration-500 hover:shadow-xl hover:shadow-purple-500/20"
                  >
                    {/* City Image */}
                    <div className="relative h-40 overflow-hidden">
                      <img 
                        src={city.image} 
                        alt={city.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      
                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
                      
                      {/* Event Count Badge */}
                      <div className="absolute top-3 right-3">
                        <span className="px-3 py-1.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-xs font-semibold text-white shadow-lg backdrop-blur-sm">
                          {city.eventCount}
                        </span>
                      </div>

                      {/* City Name */}
                      <div className="absolute bottom-3 left-3">
                        <h3 className="text-xl font-bold text-white mb-1">
                          {city.name}
                        </h3>
                        <div className="flex items-center text-gray-300 text-xs">
                          <FaCalendarAlt className="mr-1 text-purple-400" />
                          <span>This weekend</span>
                        </div>
                      </div>
                    </div>

                    {/* Popular Events */}
                    <div className="p-4 bg-white/5 backdrop-blur-sm">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-gray-400">POPULAR EVENTS</span>
                        <div className="flex items-center">
                          <FaStar className="text-yellow-400 text-xs mr-1" />
                          <span className="text-xs text-gray-300">Trending</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        {city.popularEvents.map((event, idx) => (
                          <div key={idx} className="flex items-center justify-between group/event">
                            <span className="text-xs text-gray-300 group-hover/event:text-white transition-colors">
                              {event}
                            </span>
                            <FaTicketAlt className="text-[10px] text-purple-400 opacity-0 group-hover/event:opacity-100 transition-opacity" />
                          </div>
                        ))}
                      </div>

                      {/* Explore Link */}
                      <div className="mt-3 pt-2 border-t border-white/10">
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-purple-400 group-hover:text-purple-300 transition-colors">
                            Explore Events
                          </span>
                          <FaArrowRight className="text-[10px] text-purple-400 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </div>
            ))}
          </Slider>
        </div>

        {/* Mobile View All Link */}
        <div className="lg:hidden flex justify-center mt-8">
          <Link 
            to="/cities" 
            className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl text-white shadow-lg hover:shadow-xl transition-all duration-300 group"
          >
            <span className="text-sm font-medium">View All Cities</span>
            <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Custom Dots Styling */}
        <style jsx>{`
          .city-slider .slick-dots {
            bottom: -40px;
          }
          .city-slider .slick-dots li {
            margin: 0 4px;
          }
          .city-slider .slick-dots li button {
            width: 24px;
            height: 6px;
            padding: 0;
          }
          .city-slider .slick-dots li button:before {
            content: '';
            width: 24px;
            height: 6px;
            background: rgba(255,255,255,0.2);
            border-radius: 6px;
            opacity: 1;
            transition: all 0.3s ease;
          }
          .city-slider .slick-dots li.slick-active button:before {
            background: linear-gradient(to right, #8B5CF6, #EC4899);
            width: 36px;
          }
        `}</style>
      </div>
    </section>
  );
};

export default EventInCity;