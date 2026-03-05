// components/HomepageBanner.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronLeft, FaChevronRight, FaArrowRight, FaTimes } from 'react-icons/fa';

// 🎪 1. STATIC HERO BANNER - FIXED DATA KE SAATH
const HomepageBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showPopup, setShowPopup] = useState(true);

  // 📌 STATIC BANNER DATA - YAHI DIKHEGA
  const heroBanners = [
    {
      id: 1,
      title: "Coldplay Concert 2026",
      description: "Music of the Spheres World Tour - Live in Mumbai",
      image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1200",
      link: "/events/coldplay-concert",
      linkText: "Book Now",
      buttonColor: "#ED64A6",
      buttonTextColor: "#FFFFFF"
    },
    {
      id: 2,
      title: "IPL 2026 - Opening Ceremony",
      description: "Witness the biggest cricket extravaganza",
      image: "https://images.unsplash.com/photo-1540748013346-97a9c0e3b47c?w=1200",
      link: "/events/ipl-2026",
      linkText: "Get Tickets",
      buttonColor: "#F59E0B",
      buttonTextColor: "#FFFFFF"
    },
    {
      id: 3,
      title: "Summer Music Festival",
      description: "3 days of non-stop music with top artists",
      image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1200",
      link: "/events/summer-fest",
      linkText: "View Lineup",
      buttonColor: "#10B981",
      buttonTextColor: "#FFFFFF"
    }
  ];

  // 📌 STATIC FEATURED BANNERS
  const featuredBanners = [
    {
      id: 1,
      title: "Comedy Night with Kapil",
      description: "Laughter Unlimited - Special Show",
      image: "https://images.unsplash.com/photo-1527224857830-43a7acc85260?w=800",
      link: "/events/comedy-night",
      linkText: "Book Seats",
      buttonColor: "#ED64A6",
      backgroundColor: "#B83280"
    },
    {
      id: 2,
      title: "Tech Summit 2026",
      description: "Future of AI & Technology",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800",
      link: "/events/tech-summit",
      linkText: "Register",
      buttonColor: "#4299E1",
      backgroundColor: "#2C5282"
    },
    {
      id: 3,
      title: "Food & Wine Festival",
      description: "Culinary delights from around the world",
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800",
      link: "/events/food-festival",
      linkText: "Explore",
      buttonColor: "#9F7AEA",
      backgroundColor: "#C05621"
    }
  ];

  // 📌 STATIC SIDEBAR BANNER
  const sidebarBanner = {
    id: 1,
    title: "IPL 2026",
    description: "Book IPL Tickets Now - 50% Off",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800",
    link: "/events/ipl-tickets",
    linkText: "Get Offer",
    buttonColor: "#ED64A6",
    buttonTextColor: "#FFFFFF",
    backgroundColor: "#6B46C1"
  };

  // 📌 STATIC BOTTOM BANNER
  const bottomBanner = {
    id: 1,
    title: "Download EventHub App",
    description: "Get ₹200 off on your first booking",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200",
    link: "/download",
    linkText: "Download Now",
    buttonColor: "#ED64A6",
    buttonTextColor: "#FFFFFF",
    backgroundColor: "#6B46C1"
  };

  // 📌 STATIC POPUP BANNER
  const popupBanner = {
    id: 1,
    title: "Special Offer! 🎉",
    description: "Get 20% off on your first booking",
    image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?w=800",
    link: "/signup",
    linkText: "Claim Offer",
    buttonColor: "#ED64A6",
    buttonTextColor: "#FFFFFF"
  };

  // Auto slide for hero banners
  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroBanners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-slate-900">
      {/* 🎪 1. HERO BANNER - CAROUSEL */}
      <div className="relative h-[450px] lg:h-[450px] w-full overflow-hidden">
        <AnimatePresence mode="wait">
          {heroBanners.map((banner, index) => (
            index === currentSlide && (
              <motion.div
                key={banner.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img 
                    src={banner.image} 
                    alt={banner.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
                </div>

                {/* Content */}
                <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
                  <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="max-w-2xl"
                  >
                    <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4">
                      {banner.title}
                    </h1>
                    <p className="text-lg lg:text-xl text-gray-200 mb-6">
                      {banner.description}
                    </p>
                    <a
                      href={banner.link}
                      className="inline-flex items-center px-6 py-3 rounded-lg font-semibold transition-all hover:scale-105"
                      style={{
                        backgroundColor: banner.buttonColor,
                        color: banner.buttonTextColor
                      }}
                    >
                      {banner.linkText}
                      <FaArrowRight className="ml-2" />
                    </a>
                  </motion.div>
                </div>
              </motion.div>
            )
          ))}
        </AnimatePresence>

        {/* Navigation Arrows */}
        {heroBanners.length > 1 && (
          <>
            <button
              onClick={() => setCurrentSlide((prev) => (prev - 1 + heroBanners.length) % heroBanners.length)}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white backdrop-blur-sm"
            >
              <FaChevronLeft />
            </button>
            <button
              onClick={() => setCurrentSlide((prev) => (prev + 1) % heroBanners.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white backdrop-blur-sm"
            >
              <FaChevronRight />
            </button>

            {/* Dots */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
              {heroBanners.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentSlide ? 'w-6 bg-white' : 'bg-white/50 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* 🖼️ 2. FEATURED BANNERS - GRID */}
      {/* <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
          <span className="w-1 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-2" />
          Featured Events
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredBanners.map((banner) => (
            <motion.a
              key={banner.id}
              href={banner.link}
              whileHover={{ y: -5 }}
              className="group relative h-64 rounded-2xl overflow-hidden shadow-xl"
              style={{ backgroundColor: banner.backgroundColor }}
            >
              <img 
                src={banner.image} 
                alt={banner.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-xl font-bold text-white mb-1">{banner.title}</h3>
                <p className="text-sm text-gray-200 mb-3">{banner.description}</p>
                <span 
                  className="inline-flex items-center text-sm font-medium"
                  style={{ color: banner.buttonColor }}
                >
                  {banner.linkText} →
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div> */}

      {/* 📌 3. SIDEBAR BANNER - RIGHT SIDE WALA */}
      {/* <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="flex flex-col lg:flex-row gap-8">
        
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <span className="w-1 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-2" />
              Upcoming Events
            </h2>
            <div className="space-y-4">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="bg-white/5 rounded-xl p-4">
                  <h4 className="text-white font-medium">Event {item}</h4>
                  <p className="text-gray-400 text-sm">Date: March {item + 10}, 2026</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-80">
            <a
              href={sidebarBanner.link}
              className="block group"
            >
              <div 
                className="relative h-96 rounded-2xl overflow-hidden shadow-xl"
                style={{ backgroundColor: sidebarBanner.backgroundColor }}
              >
                <img 
                  src={sidebarBanner.image} 
                  alt={sidebarBanner.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl font-bold text-white mb-2">{sidebarBanner.title}</h3>
                  <p className="text-sm text-gray-200 mb-4">{sidebarBanner.description}</p>
                  <button
                    className="w-full px-4 py-3 rounded-lg text-sm font-medium hover:scale-105 transition-transform"
                    style={{
                      backgroundColor: sidebarBanner.buttonColor,
                      color: sidebarBanner.buttonTextColor
                    }}
                  >
                    {sidebarBanner.linkText}
                  </button>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div> */}

      {/* 📱 4. BOTTOM BANNER - FULL WIDTH */}
      {/* <div className="relative h-48 bg-cover bg-center"
        style={{ 
          backgroundColor: bottomBanner.backgroundColor,
          backgroundImage: `url(${bottomBanner.image})`,
          backgroundBlendMode: 'overlay'
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div>
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-2">
              {bottomBanner.title}
            </h3>
            <p className="text-white/80">{bottomBanner.description}</p>
          </div>
          <a
            href={bottomBanner.link}
            className="px-6 py-3 rounded-lg font-medium hover:scale-105 transition-transform shadow-lg"
            style={{
              backgroundColor: bottomBanner.buttonColor,
              color: bottomBanner.buttonTextColor
            }}
          >
            {bottomBanner.linkText}
          </a>
        </div>
      </div> */}

      {/* 🎯 5. POPUP BANNER - MODAL */}
      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative max-w-lg w-full bg-gradient-to-br from-purple-900 to-pink-900 rounded-3xl overflow-hidden shadow-2xl"
          >
            <button
              onClick={() => setShowPopup(false)}
              className="absolute top-4 right-4 w-8 h-8 bg-white/10 hover:bg-white/20 rounded-lg text-white flex items-center justify-center z-10"
            >
              <FaTimes />
            </button>
            <img 
              src={popupBanner.image} 
              alt={popupBanner.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-2xl font-bold text-white mb-2">{popupBanner.title}</h3>
              <p className="text-gray-300 mb-6">{popupBanner.description}</p>
              <a
                href={popupBanner.link}
                className="block w-full px-4 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-center rounded-lg font-medium hover:shadow-lg hover:shadow-purple-500/30 transition-all"
              >
                {popupBanner.linkText}
              </a>
              <p className="text-xs text-gray-400 text-center mt-4">
                *Terms and conditions apply
              </p>
            </div>
          </motion.div>
        </div>
      )}

      {/* 🎨 6. OFFER BANNER - STRIP */}
      {/* <div className="bg-gradient-to-r from-purple-600 to-pink-600 py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <p className="text-white text-sm font-medium">
              🎉 Special Offer: Get 20% off on your first booking. Use code: <span className="font-bold">FIRST20</span>
            </p>
            <a href="/offers" className="text-white text-sm underline hover:no-underline">
              View Details →
            </a>
          </div>
        </div>
      </div> */}

      {/* 🏷️ 7. CATEGORY BANNERS */}
      {/* <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
          <span className="w-1 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-2" />
          Explore Categories
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: "Concerts", icon: "🎵", color: "from-purple-500 to-pink-500", image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=400" },
            { name: "Sports", icon: "🏏", color: "from-orange-500 to-red-500", image: "https://images.unsplash.com/photo-1540748013346-97a9c0e3b47c?w=400" },
            { name: "Theater", icon: "🎭", color: "from-yellow-500 to-amber-500", image: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=400" },
            { name: "Workshops", icon: "💻", color: "from-green-500 to-emerald-500", image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400" }
          ].map((category, index) => (
            <a
              key={index}
              href={`/events/${category.name.toLowerCase()}`}
              className="group relative h-40 rounded-xl overflow-hidden"
            >
              <img 
                src={category.image} 
                alt={category.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className={`absolute inset-0 bg-gradient-to-r ${category.color} opacity-80`} />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl mb-2">{category.icon}</span>
                <span className="text-white font-semibold">{category.name}</span>
              </div>
            </a>
          ))}
        </div>
      </div> */}
    </div>
  );
};

export default HomepageBanner;