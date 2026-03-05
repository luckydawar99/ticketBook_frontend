// components/RecommendedMovies.jsx
import React from 'react';
import { motion } from 'framer-motion';
import Slider from 'react-slick';
import { 
  FaStar, FaClock, FaCalendarAlt, FaHeart,
  FaChevronLeft, FaChevronRight, FaPlay,
  FaFilm, FaLanguage, FaTicketAlt
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

// Import slick carousel styles
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const RecommendedMovies = () => {
  // 📌 STATIC RECOMMENDED MOVIES DATA - 12 MOVIES
  const recommendedMovies = [
    // Hollywood Blockbusters
    {
      id: 1,
      title: "Avatar: The Way of Water",
      language: "English",
      genre: "Sci-Fi/Adventure",
      duration: "3h 12m",
      releaseDate: "16 Dec 2026",
      rating: 4.8,
      reviews: "2.1M",
      image: "https://images.unsplash.com/photo-1535016124720-4cf5f5b6c6a8?w=800",
      poster: "https://images.unsplash.com/photo-1535016124720-4cf5f5b6c6a8?w=400",
      format: ["3D", "IMAX"],
      price: "₹399",
      badge: "MUST WATCH",
      badgeColor: "from-purple-500 to-pink-500",
      director: "James Cameron",
      cast: "Sam Worthington, Zoe Saldana"
    },
    {
      id: 2,
      title: "Oppenheimer",
      language: "English",
      genre: "Biography/Drama",
      duration: "3h 0m",
      releaseDate: "21 Jul 2026",
      rating: 4.9,
      reviews: "1.8M",
      image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=800",
      poster: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400",
      format: ["4K", "HDR"],
      price: "₹349",
      badge: "CRITICAL",
      badgeColor: "from-blue-500 to-cyan-500",
      director: "Christopher Nolan",
      cast: "Cillian Murphy, Emily Blunt"
    },
    {
      id: 3,
      title: "Dune: Part Two",
      language: "English",
      genre: "Sci-Fi/Adventure",
      duration: "2h 46m",
      releaseDate: "15 Mar 2026",
      rating: 4.7,
      reviews: "1.2M",
      image: "https://images.unsplash.com/photo-1518834107814-9b6acb5f5d9b?w=800",
      poster: "https://images.unsplash.com/photo-1518834107814-9b6acb5f5d9b?w=400",
      format: ["IMAX", "3D"],
      price: "₹399",
      badge: "TRENDING",
      badgeColor: "from-orange-500 to-red-500",
      director: "Denis Villeneuve",
      cast: "Timothée Chalamet, Zendaya"
    },
    // Bollywood Blockbusters
    {
      id: 4,
      title: "Animal Park",
      language: "Hindi",
      genre: "Action/Drama",
      duration: "2h 48m",
      releaseDate: "25 Dec 2026",
      rating: 4.6,
      reviews: "850K",
      image: "https://images.unsplash.com/photo-1533923157269-e1e8a2971f09?w=800",
      poster: "https://images.unsplash.com/photo-1533923157269-e1e8a2971f09?w=400",
      format: ["4K"],
      price: "₹299",
      badge: "HOT",
      badgeColor: "from-red-500 to-pink-500",
      director: "Sandeep Reddy Vanga",
      cast: "Ranbir Kapoor, Rashmika Mandanna"
    },
    {
      id: 5,
      title: "Fighter 2",
      language: "Hindi",
      genre: "Action/Thriller",
      duration: "2h 38m",
      releaseDate: "26 Jan 2026",
      rating: 4.5,
      reviews: "720K",
      image: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=800",
      poster: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=400",
      format: ["IMAX"],
      price: "₹329",
      badge: "MOST ANTICIPATED",
      badgeColor: "from-yellow-500 to-amber-500",
      director: "Siddharth Anand",
      cast: "Hrithik Roshan, Deepika Padukone"
    },
    {
      id: 6,
      title: "Pushpa 2: The Rule",
      language: "Telugu",
      genre: "Action/Drama",
      duration: "2h 52m",
      releaseDate: "15 Aug 2026",
      rating: 4.7,
      reviews: "1.5M",
      image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800",
      poster: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400",
      format: ["4K", "3D"],
      price: "₹279",
      badge: "BLOCKBUSTER",
      badgeColor: "from-green-500 to-emerald-500",
      director: "Sukumar",
      cast: "Allu Arjun, Rashmika Mandanna"
    },
    // South Indian
    {
      id: 7,
      title: "Kalki 2898 AD",
      language: "Telugu",
      genre: "Sci-Fi/Fantasy",
      duration: "3h 0m",
      releaseDate: "12 May 2026",
      rating: 4.8,
      reviews: "950K",
      image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800",
      poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400",
      format: ["IMAX", "3D"],
      price: "₹399",
      badge: "EPIC",
      badgeColor: "from-purple-500 to-indigo-500",
      director: "Nag Ashwin",
      cast: "Prabhas, Deepika Padukone"
    },
    {
      id: 8,
      title: "Leo 2",
      language: "Tamil",
      genre: "Action/Thriller",
      duration: "2h 45m",
      releaseDate: "19 Apr 2026",
      rating: 4.6,
      reviews: "680K",
      image: "https://images.unsplash.com/photo-1626197031507-c17099753214?w=800",
      poster: "https://images.unsplash.com/photo-1626197031507-c17099753214?w=400",
      format: ["4K"],
      price: "₹279",
      badge: "HIT",
      badgeColor: "from-orange-500 to-red-500",
      director: "Lokesh Kanagaraj",
      cast: "Vijay, Trisha"
    },
    {
      id: 9,
      title: "Salaar 2",
      language: "Telugu",
      genre: "Action/Thriller",
      duration: "2h 55m",
      releaseDate: "28 Sep 2026",
      rating: 4.5,
      reviews: "820K",
      image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800",
      poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400",
      format: ["IMAX"],
      price: "₹299",
      badge: "MASS",
      badgeColor: "from-red-500 to-pink-500",
      director: "Prashanth Neel",
      cast: "Prabhas, Prithviraj"
    },
    // Hollywood Animation
    {
      id: 10,
      title: "Kung Fu Panda 4",
      language: "English",
      genre: "Animation/Comedy",
      duration: "1h 45m",
      releaseDate: "8 Mar 2026",
      rating: 4.7,
      reviews: "520K",
      image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=800",
      poster: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=400",
      format: ["3D", "4K"],
      price: "₹299",
      badge: "FAMILY",
      badgeColor: "from-green-500 to-teal-500",
      director: "Mike Mitchell",
      cast: "Jack Black, Awkwafina"
    },
    {
      id: 11,
      title: "Spider-Man: Beyond the Spider-Verse",
      language: "English",
      genre: "Animation/Action",
      duration: "2h 20m",
      releaseDate: "29 Mar 2026",
      rating: 4.9,
      reviews: "1.1M",
      image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=800",
      poster: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=400",
      format: ["IMAX", "3D"],
      price: "₹399",
      badge: "MUST WATCH",
      badgeColor: "from-blue-500 to-purple-500",
      director: "Joaquim Dos Santos",
      cast: "Shameik Moore, Hailee Steinfeld"
    },
    {
      id: 12,
      title: "Inside Out 2",
      language: "English",
      genre: "Animation/Drama",
      duration: "1h 50m",
      releaseDate: "14 Jun 2026",
      rating: 4.8,
      reviews: "680K",
      image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800",
      poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400",
      format: ["3D"],
      price: "₹299",
      badge: "CRITICAL",
      badgeColor: "from-yellow-500 to-orange-500",
      director: "Kelsey Mann",
      cast: "Amy Poehler, Maya Hawke"
    }
  ];

  // 🎠 Slick Slider Settings
  const settings = {
    // dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    arrows: true,
    prevArrow: <CustomPrevArrow />,
    nextArrow: <CustomNextArrow />,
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
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: false,
          dots: true
        }
      }
    ]
  };

  // Custom Arrow Components
  function CustomPrevArrow(props) {
    const { onClick } = props;
    return (
      <button
        onClick={onClick}
        className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform"
      >
        <FaChevronLeft />
      </button>
    );
  }

  function CustomNextArrow(props) {
    const { onClick } = props;
    return (
      <button
        onClick={onClick}
        className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform"
      >
        <FaChevronRight />
      </button>
    );
  }

  return (
    <section className="py-12 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header with Film Icon */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
              <FaFilm className="text-white text-xl" />
            </div>
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold text-white">
                 Recommended Movies
              </h2>
           
            </div>
          </div>
          
          {/* View All Link */}
          <Link 
            to="/movies" 
            className="text-purple-400 hover:text-purple-300 text-sm font-medium flex items-center space-x-1"
          >
            <span>View All</span>
            <span>→</span>
          </Link>
        </div>

        {/* 🎠 Movie Carousel */}
        <Slider {...settings} className="movies-slider -mx-2">
          {recommendedMovies.map((movie) => (
            <div key={movie.id} className="px-2">
              <motion.div
                whileHover={{ y: -5 }}
                className="group bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden hover:border-purple-500/50 transition-all duration-300"
              >
                {/* Movie Poster */}
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={movie.image} 
                    alt={movie.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  
                  {/* Badge */}
                  <div className="absolute top-3 left-3">
                    <span className={`px-2 py-1 bg-gradient-to-r ${movie.badgeColor} rounded-lg text-xs font-semibold text-white shadow-lg`}>
                      🎬 {movie.badge}
                    </span>
                  </div>
                  
                  {/* Format Badge */}
                  <div className="absolute top-3 right-3 flex flex-col space-y-1">
                    {movie.format.map((fmt, i) => (
                      <span key={i} className="px-2 py-1 bg-black/70 backdrop-blur-sm rounded-lg text-xs text-white">
                        {fmt}
                      </span>
                    ))}
                  </div>
                  
                  {/* Rating */}
                  <div className="absolute bottom-3 left-3 flex items-center space-x-1">
                    <FaStar className="text-yellow-400 text-sm" />
                    <span className="text-white font-semibold text-sm">{movie.rating}</span>
                    <span className="text-gray-400 text-xs">({movie.reviews})</span>
                  </div>
                  
                  {/* Wishlist Button */}
                  <button className="absolute bottom-3 right-3 w-8 h-8 bg-black/50 backdrop-blur-sm rounded-lg flex items-center justify-center text-white hover:bg-pink-500 transition-colors">
                    <FaHeart className="text-sm" />
                  </button>
                </div>

                {/* Movie Details */}
                <div className="p-4">
                  <div className="mb-2">
                    <h3 className="text-lg font-semibold text-white leading-tight line-clamp-1">
                      {movie.title}
                    </h3>
                    <div className="flex items-center space-x-2 mt-1">
                      <FaLanguage className="text-purple-400 text-xs" />
                      <span className="text-xs text-gray-400">{movie.language}</span>
                      <span className="text-xs text-gray-600">•</span>
                      <FaClock className="text-purple-400 text-xs" />
                      <span className="text-xs text-gray-400">{movie.duration}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs text-gray-400">{movie.genre}</span>
                    <div className="flex items-center">
                      <FaCalendarAlt className="text-purple-400 text-xs mr-1" />
                      <span className="text-xs text-gray-400">{movie.releaseDate}</span>
                    </div>
                  </div>

                  {/* Cast & Director */}
                  <div className="mb-3">
                    <p className="text-xs text-gray-500 line-clamp-1">
                      <span className="text-gray-400">Director:</span> {movie.director}
                    </p>
                    <p className="text-xs text-gray-500 line-clamp-1 mt-0.5">
                      <span className="text-gray-400">Cast:</span> {movie.cast}
                    </p>
                  </div>

                  {/* Price & Book Button */}
                  <div className="flex items-center justify-between pt-3 border-t border-white/10">
                    <div>
                      <span className="text-xs text-gray-400 block">Starting from</span>
                      <span className="text-lg font-bold text-white">{movie.price}</span>
                    </div>
                    <Link
                      to={`/movie/${movie.id}`}
                      className="flex items-center space-x-1 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-medium rounded-lg hover:shadow-lg hover:shadow-purple-500/30 transition-all"
                    >
                      <FaTicketAlt className="text-xs" />
                      <span>Book</span>
                    </Link>
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default RecommendedMovies;