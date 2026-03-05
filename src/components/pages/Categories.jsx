// components/HomepageCategorySlider.jsx
import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import Slider from 'react-slick';
import { 
  FaMicrophone, FaFutbol, FaTheaterMasks, FaLaptop,
  FaPalette, FaEllipsisH, FaFire,
  FaArrowRight, FaRegLaugh, FaUtensils, FaBriefcase,
  FaChevronLeft, FaChevronRight, FaStar
} from 'react-icons/fa';
import { MdLocalMovies } from 'react-icons/md';
import { GiPartyPopper } from 'react-icons/gi';
import { BsBuilding } from 'react-icons/bs';
import { Link } from 'react-router-dom';

// Import slick carousel styles
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const HomepageCategorySlider = () => {
  const sliderRef = useRef(null);

  // 📌 ALL CATEGORIES - HOMEPAGE SLIDER KE LIYE
  const categories = [
    {
      id: 1,
      name: "Concerts",
      icon: <FaMicrophone />,
      eventCount: "2.3K",
      color: "from-purple-500 to-pink-500",
      lightColor: "bg-purple-500/10",
      textColor: "text-purple-400",
      borderColor: "border-purple-500/30",
      link: "/category/concerts"
    },
    {
      id: 2,
      name: "Sports",
      icon: <FaFutbol />,
      eventCount: "1.8K",
      color: "from-orange-500 to-red-500",
      lightColor: "bg-orange-500/10",
      textColor: "text-orange-400",
      borderColor: "border-orange-500/30",
      link: "/category/sports"
    },
    {
      id: 3,
      name: "Theater",
      icon: <FaTheaterMasks />,
      eventCount: "1.2K",
      color: "from-yellow-500 to-amber-500",
      lightColor: "bg-yellow-500/10",
      textColor: "text-yellow-400",
      borderColor: "border-yellow-500/30",
      link: "/category/theater"
    },
    {
      id: 4,
      name: "Comedy",
      icon: <FaRegLaugh />,
      eventCount: "856",
      color: "from-green-500 to-emerald-500",
      lightColor: "bg-green-500/10",
      textColor: "text-green-400",
      borderColor: "border-green-500/30",
      link: "/category/comedy"
    },
    {
      id: 5,
      name: "Festivals",
      icon: <GiPartyPopper />,
      eventCount: "567",
      color: "from-pink-500 to-rose-500",
      lightColor: "bg-pink-500/10",
      textColor: "text-pink-400",
      borderColor: "border-pink-500/30",
      link: "/category/festivals"
    },
    {
      id: 6,
      name: "Conferences",
      icon: <BsBuilding />,
      eventCount: "934",
      color: "from-blue-500 to-cyan-500",
      lightColor: "bg-blue-500/10",
      textColor: "text-blue-400",
      borderColor: "border-blue-500/30",
      link: "/category/conferences"
    },
    {
      id: 7,
      name: "Workshops",
      icon: <FaLaptop />,
      eventCount: "1.4K",
      color: "from-indigo-500 to-purple-500",
      lightColor: "bg-indigo-500/10",
      textColor: "text-indigo-400",
      borderColor: "border-indigo-500/30",
      link: "/category/workshops"
    },
    {
      id: 8,
      name: "Exhibitions",
      icon: <FaPalette />,
      eventCount: "687",
      color: "from-purple-500 to-indigo-500",
      lightColor: "bg-purple-500/10",
      textColor: "text-purple-400",
      borderColor: "border-purple-500/30",
      link: "/category/exhibitions"
    },
    {
      id: 9,
      name: "Food & Drink",
      icon: <FaUtensils />,
      eventCount: "912",
      color: "from-red-500 to-orange-500",
      lightColor: "bg-red-500/10",
      textColor: "text-red-400",
      borderColor: "border-red-500/30",
      link: "/category/food"
    },
    {
      id: 10,
      name: "Cinema",
      icon: <MdLocalMovies />,
      eventCount: "2K",
      color: "from-yellow-500 to-orange-500",
      lightColor: "bg-yellow-500/10",
      textColor: "text-yellow-400",
      borderColor: "border-yellow-500/30",
      link: "/category/cinema"
    },
    {
      id: 11,
      name: "Business",
      icon: <FaBriefcase />,
      eventCount: "576",
      color: "from-gray-500 to-slate-500",
      lightColor: "bg-gray-500/10",
      textColor: "text-gray-400",
      borderColor: "border-gray-500/30",
      link: "/category/business"
    },
    {
      id: 12,
      name: "Other",
      icon: <FaEllipsisH />,
      eventCount: "1K",
      color: "from-gray-600 to-gray-800",
      lightColor: "bg-gray-600/10",
      textColor: "text-gray-400",
      borderColor: "border-gray-600/30",
      link: "/category/other"
    }
  ];

  // 🎠 SLICK SLIDER SETTINGS - HOMEPAGE KE LIYE
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 6,
    slidesToScroll: 2,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 5,
          slidesToScroll: 2
        }
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 2
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          dots: true
        }
      }
    ]
  };

  return (
    <section className="w-full bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-10 relative overflow-hidden">
      
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-pink-600/10 rounded-full blur-3xl" />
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
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            {/* Animated Icon */}
            <motion.div
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 5, 0]
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl blur-md opacity-60" />
              <div className="relative w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-xl">
                <FaFire className="text-white text-lg" />
              </div>
            </motion.div>
            
            <div>
              <h2 className="text-xl lg:text-2xl font-bold text-white">
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Browse Categories
                </span>
              </h2>
              <p className="text-xs text-gray-400 mt-0.5">
                <span className="text-purple-400 font-semibold">12+</span> categories • 
                <span className="text-pink-400 font-semibold ml-1">10K+ events</span>
              </p>
            </div>
          </div>

          {/* Custom Navigation Buttons */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => sliderRef.current?.slickPrev()}
              className="w-8 h-8 bg-white/5 hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 border border-white/10 hover:border-transparent"
            >
              <FaChevronLeft className="text-sm" />
            </button>
            <button
              onClick={() => sliderRef.current?.slickNext()}
              className="w-8 h-8 bg-white/5 hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 border border-white/10 hover:border-transparent"
            >
              <FaChevronRight className="text-sm" />
            </button>
          </div>
        </div>

        {/* 🎠 CATEGORY SLIDER */}
        <div className="relative px-1">
          <Slider ref={sliderRef} {...settings} className="category-slider">
            {categories.map((category) => (
              <div key={category.id} className="px-2">
                <Link to={category.link}>
                  <motion.div
                    whileHover={{ y: -4, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="group relative bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 rounded-xl p-4 hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/20"
                  >
                    <div className="flex flex-col items-center text-center">
                      {/* Icon Circle */}
                      <motion.div 
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                        className={`w-14 h-14 ${category.lightColor} group-hover:bg-white/20 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-all duration-300 shadow-lg`}
                      >
                        <div className={`text-2xl ${category.textColor} group-hover:text-white transition-colors duration-300`}>
                          {category.icon}
                        </div>
                      </motion.div>

                      {/* Category Name */}
                      <h3 className="text-sm font-semibold text-white group-hover:text-white mb-1.5">
                        {category.name}
                      </h3>

                      {/* Event Count Badge */}
                      <div className="inline-flex items-center px-2.5 py-1 bg-white/10 group-hover:bg-white/20 rounded-full backdrop-blur-sm">
                        <span className="text-[10px] font-medium text-gray-300 group-hover:text-white">
                          {category.eventCount} events
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </div>
            ))}
          </Slider>
        </div>

        {/* View All Link */}
        <div className="flex justify-center mt-6">
          <Link 
            to="/categories" 
            className="group inline-flex items-center space-x-2 px-5 py-2 bg-white/5 hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 rounded-lg transition-all duration-300 border border-white/10 hover:border-transparent"
          >
            <span className="text-xs font-medium text-gray-300 group-hover:text-white">
              View All Categories
            </span>
            <FaArrowRight className="text-[10px] text-gray-400 group-hover:text-white group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Custom Dots Styling */}
        <style jsx>{`
          .category-slider .slick-dots {
            bottom: -35px;
          }
          .category-slider .slick-dots li {
            margin: 0 3px;
          }
          .category-slider .slick-dots li button {
            width: 20px;
            height: 4px;
            padding: 0;
          }
          .category-slider .slick-dots li button:before {
            content: '';
            width: 20px;
            height: 4px;
            background: rgba(255,255,255,0.2);
            border-radius: 4px;
            opacity: 1;
            transition: all 0.3s ease;
          }
          .category-slider .slick-dots li.slick-active button:before {
            background: linear-gradient(to right, #8B5CF6, #EC4899);
            width: 32px;
          }
        `}</style>
      </div>
    </section>
  );
};

export default HomepageCategorySlider;


// // pages/Categories.jsx
// import React from 'react';
// import { motion } from 'framer-motion';
// import { 
//   FaMicrophone, FaFutbol, FaTheaterMasks, FaLaptop,
//   FaMusic, FaPalette, FaEllipsisH, FaFire,
//   FaArrowRight, FaTicketAlt, FaMapMarkerAlt,
//   FaCalendarAlt, FaStar, FaHeart, FaRegLaugh,
//   FaFilm, FaUtensils, FaBriefcase
// } from 'react-icons/fa';
// import { MdFestival, MdFoodBank, MdBusinessCenter, MdLocalMovies } from 'react-icons/md';
// import { GiPartyPopper, GiPaintBrush, GiSoccerBall } from 'react-icons/gi';
// import { BsBuilding, BsCameraReels } from 'react-icons/bs';
// import { Link } from 'react-router-dom';

// const Categories = () => {
//   // 📌 ALL EVENT CATEGORIES - 12 CATEGORIES (FIXED ICONS)
//   const categories = [
//     {
//       id: 1,
//       name: "Concerts",
//       icon: <FaMicrophone className="text-3xl" />, // ✅ FIXED: GiConcert → FaMicrophone
//       image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=800",
//       eventCount: 245,
//       color: "from-purple-500 to-pink-500",
//       description: "Live music, concerts, music festivals",
//       popularEvents: ["Coldplay", "Ed Sheeran", "Arijit Singh", "Sunburn"]
//     },
//     {
//       id: 2,
//       name: "Sports",
//       icon: <FaFutbol className="text-3xl" />,
//       image: "https://images.unsplash.com/photo-1540748013346-97a9c0e3b47c?w=800",
//       eventCount: 189,
//       color: "from-orange-500 to-red-500",
//       description: "Cricket, football, kabaddi, wrestling",
//       popularEvents: ["IPL 2026", "India vs Australia", "Pro Kabaddi", "ISL"]
//     },
//     {
//       id: 3,
//       name: "Theater",
//       icon: <FaTheaterMasks className="text-3xl" />,
//       image: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=800",
//       eventCount: 156,
//       color: "from-yellow-500 to-amber-500",
//       description: "Plays, musicals, drama performances",
//       popularEvents: ["The Lion King", "Harry Potter", "Mughal-e-Azam", "Chhava"]
//     },
//     {
//       id: 4,
//       name: "Comedy",
//       icon: <FaRegLaugh className="text-3xl" />, // ✅ FIXED: FaMusic → FaRegLaugh
//       image: "https://images.unsplash.com/photo-1527224857830-43a7acc85260?w=800",
//       eventCount: 98,
//       color: "from-green-500 to-emerald-500",
//       description: "Stand-up comedy, comedy shows, open mic",
//       popularEvents: ["Kapil Sharma", "Zakir Khan", "Bassi", "Samay Raina"]
//     },
//     {
//       id: 5,
//       name: "Festivals",
//       icon: <GiPartyPopper className="text-3xl" />,
//       image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800",
//       eventCount: 67,
//       color: "from-pink-500 to-rose-500",
//       description: "Cultural festivals, music festivals, celebrations",
//       popularEvents: ["Sunburn", "NH7 Weekender", "Hornbill", "Ganesh Chaturthi"]
//     },
//     {
//       id: 6,
//       name: "Conferences",
//       icon: <BsBuilding className="text-3xl" />,
//       image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800",
//       eventCount: 134,
//       color: "from-blue-500 to-cyan-500",
//       description: "Tech conferences, business summits",
//       popularEvents: ["Tech Summit", "Startup Conclave", "AI Conference", "Google I/O"]
//     },
//     {
//       id: 7,
//       name: "Workshops",
//       icon: <FaLaptop className="text-3xl" />,
//       image: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=800",
//       eventCount: 178,
//       color: "from-indigo-500 to-purple-500",
//       description: "Learning sessions, skill development",
//       popularEvents: ["AI Workshop", "Digital Marketing", "Photography", "Coding"]
//     },
//     {
//       id: 8,
//       name: "Exhibitions",
//       icon: <FaPalette className="text-3xl" />,
//       image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?w=800",
//       eventCount: 87,
//       color: "from-purple-500 to-indigo-500",
//       description: "Art exhibitions, trade shows, expos",
//       popularEvents: ["India Art Fair", "Auto Expo", "Book Fair", "Fashion Week"]
//     },
//     {
//       id: 9,
//       name: "Food & Drink",
//       icon: <FaUtensils className="text-3xl" />, // ✅ FIXED: MdFoodBank → FaUtensils
//       image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800",
//       eventCount: 112,
//       color: "from-red-500 to-orange-500",
//       description: "Food festivals, wine tasting, culinary events",
//       popularEvents: ["Grub Fest", "Street Food Festival", "Wine Tasting", "Beer Festival"]
//     },
//     {
//       id: 10,
//       name: "Cinema",
//       icon: <MdLocalMovies className="text-3xl" />, // ✅ FIXED: BsCameraReels → MdLocalMovies
//       image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800",
//       eventCount: 203,
//       color: "from-yellow-500 to-orange-500",
//       description: "Movie screenings, film festivals, premieres",
//       popularEvents: ["IIFA", "Film Festival", "Oscar Night", "Movie Premieres"]
//     },
//     {
//       id: 11,
//       name: "Business",
//       icon: <FaBriefcase className="text-3xl" />, // ✅ FIXED: MdBusinessCenter → FaBriefcase
//       image: "https://images.unsplash.com/photo-1559223607-a43c9904c9a0?w=800",
//       eventCount: 76,
//       color: "from-gray-500 to-slate-500",
//       description: "Networking events, business meets",
//       popularEvents: ["Startup Pitch", "Investor Meet", "Business Summit", "Trade Fair"]
//     },
//     {
//       id: 12,
//       name: "Other Events",
//       icon: <FaEllipsisH className="text-3xl" />,
//       image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800",
//       eventCount: 145,
//       color: "from-gray-600 to-gray-800",
//       description: "Kids events, family shows, special events",
//       popularEvents: ["Kids Festival", "Magic Show", "New Year Eve", "Wedding Expo"]
//     }
//   ];

//   // 📌 FEATURED CATEGORIES - TOP 4
//   const featuredCategories = categories.slice(0, 4);

//   // 📌 POPULAR CITIES
//   const popularCities = [
//     { name: "Mumbai", count: 450, image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=400" },
//     { name: "Delhi", count: 520, image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400" },
//     { name: "Bangalore", count: 380, image: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=400" },
//     { name: "Pune", count: 290, image: "https://images.unsplash.com/photo-1626014302036-36bb2840d6e9?w=400" },
//     { name: "Chennai", count: 310, image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400" },
//     { name: "Kolkata", count: 270, image: "https://images.unsplash.com/photo-1558433952-5e462e179b3a?w=400" }
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      
//       {/* 🎪 HERO SECTION */}
   

//       {/* 🎯 FEATURED CATEGORIES - TOP 4 */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//         <div className="flex items-center justify-between mb-8">
//           <div className="flex items-center space-x-3">
//             <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
//               <FaFire className="text-white text-lg" />
//             </div>
//             <h2 className="text-2xl font-bold text-white">Featured Categories</h2>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//           {featuredCategories.map((category, index) => (
//             <motion.div
//               key={category.id}
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: index * 0.1 }}
//               whileHover={{ y: -5 }}
//               className="group relative h-64 rounded-2xl overflow-hidden cursor-pointer"
//             >
//               <img 
//                 src={category.image} 
//                 alt={category.name}
//                 className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
              
//               <div className="absolute inset-0 p-6 flex flex-col justify-end">
//                 <div className={`w-12 h-12 bg-gradient-to-r ${category.color} rounded-xl flex items-center justify-center mb-3 shadow-lg`}>
//                   <span className="text-white text-xl">{category.icon}</span>
//                 </div>
//                 <h3 className="text-2xl font-bold text-white mb-1">{category.name}</h3>
//                 <p className="text-gray-300 text-sm mb-2">{category.eventCount}+ Events</p>
//                 <div className="flex items-center text-purple-400 text-sm font-medium group-hover:translate-x-2 transition-transform">
//                   <span>Explore Now</span>
//                   <FaArrowRight className="ml-2 text-xs" />
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>

//       {/* 🎪 ALL CATEGORIES GRID */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//         <div className="flex items-center justify-between mb-8">
//           <div className="flex items-center space-x-3">
//             <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
//               <FaTicketAlt className="text-white text-lg" />
//             </div>
//             <h2 className="text-2xl font-bold text-white">All Categories</h2>
//           </div>
//           <span className="text-sm text-gray-400">{categories.length} Categories</span>
//         </div>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
//           {categories.map((category, index) => (
//             <motion.div
//               key={category.id}
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: index * 0.05 }}
//               whileHover={{ y: -3 }}
//               className="group bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-5 hover:border-purple-500/50 transition-all duration-300"
//             >
//               <div className="flex items-start justify-between mb-3">
//                 <div className={`w-12 h-12 bg-gradient-to-r ${category.color} rounded-lg flex items-center justify-center shadow-lg`}>
//                   <span className="text-white text-xl">{category.icon}</span>
//                 </div>
//                 <span className="px-2 py-1 bg-white/10 rounded-lg text-xs text-white">
//                   {category.eventCount} Events
//                 </span>
//               </div>
              
//               <h3 className="text-lg font-semibold text-white mb-1">{category.name}</h3>
//               <p className="text-xs text-gray-400 mb-3">{category.description}</p>
              
//               <div className="mb-3">
//                 <p className="text-xs text-gray-500 mb-2">Popular:</p>
//                 <div className="flex flex-wrap gap-1.5">
//                   {category.popularEvents.slice(0, 3).map((event, i) => (
//                     <span key={i} className="px-2 py-1 bg-white/5 rounded-lg text-xs text-gray-300">
//                       {event}
//                     </span>
//                   ))}
//                 </div>
//               </div>
              
//               <Link
//                 to={`/category/${category.name.toLowerCase()}`}
//                 className="inline-flex items-center text-sm text-purple-400 hover:text-purple-300 font-medium group-hover:translate-x-1 transition-transform"
//               >
//                 Browse Events
//                 <FaArrowRight className="ml-2 text-xs" />
//               </Link>
//             </motion.div>
//           ))}
//         </div>
//       </div>

//       {/* 🏙️ POPULAR CITIES */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//         <div className="flex items-center justify-between mb-8">
//           <div className="flex items-center space-x-3">
//             <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
//               <FaMapMarkerAlt className="text-white text-lg" />
//             </div>
//             <h2 className="text-2xl font-bold text-white">Events in Your City</h2>
//           </div>
//           <Link to="/cities" className="text-sm text-purple-400 hover:text-purple-300">
//             View All Cities →
//           </Link>
//         </div>

//         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
//           {popularCities.map((city, index) => (
//             <motion.div
//               key={index}
//               whileHover={{ y: -3 }}
//               className="group relative h-32 rounded-xl overflow-hidden cursor-pointer"
//             >
//               <img 
//                 src={city.image} 
//                 alt={city.name}
//                 className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />
//               <div className="absolute bottom-0 left-0 right-0 p-3">
//                 <h3 className="text-white font-semibold text-sm">{city.name}</h3>
//                 <p className="text-gray-300 text-xs">{city.count}+ Events</p>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>

//     </div>
//   );
// };

// export default Categories;



