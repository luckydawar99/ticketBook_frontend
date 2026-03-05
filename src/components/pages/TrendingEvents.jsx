// components/TrendingEvents.jsx
import React, { useEffect, useState } from 'react';
import { motion, usePageInView } from 'framer-motion';
import Slider from 'react-slick';
import {
  FaHeart, FaMapMarkerAlt, FaCalendarAlt,
  FaClock, FaStar, FaFire,
  FaChevronLeft, FaChevronRight
} from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import axios from 'axios';

const TrendingEvents = () => {
  let api = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/';
  const [events, setEvents] = useState([]);
let navigate = useNavigate()
  const settings = {
    // dots: false,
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


  function CustomPrevArrow(props) {
    const { className, style, onClick } = props;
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
    const { className, style, onClick } = props;
    return (
      <button
        onClick={onClick}
        className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform"
      >
        <FaChevronRight />
      </button>
    );
  }


  async function TrendingEvents() {
    try {
      let res = await axios.get(`${api}events`);
      console.log("res", res.data.data)
      setEvents(res.data.data)
    } catch (error) {
      console.error("Error fetching trending events:", error);
    }
  }

  useEffect(() => {
    TrendingEvents()
  }, [])

function getNavigateDetails (id){
  navigate(`/eventDetails/${id}`)
}

  return (
    <section className="py-8 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header with Fire Icon */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center shadow-lg">
              <FaFire className="text-white text-xl" />
            </div>
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold text-white">
                Trending Events
              </h2>

            </div>
          </div>

          {/* View All Link */}
          <Link
            to="/trending"
            className="text-purple-400 hover:text-purple-300 text-sm font-medium flex items-center space-x-1"
          >
            <span>View All</span>
            <span>→</span>
          </Link>
        </div>

        {/* 🎠 Slick Carousel - Trending Events Slider */}
        <Slider {...settings} className="trending-slider -mx-2">
          {events.map((event) => (
            <div key={event.id} className="px-2"
            onClick={()=>getNavigateDetails(event?._id)}
            >
              <motion.div
                whileHover={{ y: -5 }}
                className="group bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden hover:border-purple-500/50 transition-all duration-300"
              >
                {/* Event Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={event.images[0]}
                    alt={event.title}
                    // images[0]
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                  {/* Badge */}
                  <div className="absolute top-3 left-3">
                    <span className={`px-2 py-1 bg-gradient-to-r ${event.badgeColor} rounded-lg text-xs font-semibold text-white shadow-lg`}>
                      🔥 {event.category}
                    </span>
                  </div>

                  {/* Discount Badge */}
                  {event.discount > 0 && (
                    <div className="absolute top-3 right-3">
                      <span className="px-2 py-1 bg-green-500/90 backdrop-blur-sm rounded-lg text-xs font-semibold text-white">
                        {event.discount}% OFF
                      </span>
                    </div>
                  )}

                  {/* Wishlist Button */}
                  <button className="absolute bottom-3 right-3 w-8 h-8 bg-black/50 backdrop-blur-sm rounded-lg flex items-center justify-center text-white hover:bg-pink-500 transition-colors">
                    <FaHeart className="text-sm" />
                  </button>

                  {/* Price */}
                  <div className="absolute bottom-3 left-3">
                    <div className="flex items-center space-x-2">
                      <span className="text-xl font-bold text-white">
                        ₹{event.ticketPrice}
                      </span>
                      {event.discount > 0 && (
                        <span className="text-xs text-gray-400 line-through">
                          ₹{event.ticketPrice}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Event Details */}
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <span className="text-xs text-purple-400 font-medium">
                        {event.category}
                      </span>
                      <h3 className="text-base font-semibold text-white leading-tight mt-1 line-clamp-1">
                        {event.title}
                      </h3>
                      <h3 className="text-base font-semibold text-white leading-tight mt-1 line-clamp-1">
                        {event.description}
                      </h3>
                    </div>
                    <div className="flex items-center space-x-1">
                      <FaStar className="text-yellow-400 text-xs" />
                      <span className="text-xs text-white">4.5</span>
                    </div>
                  </div>

                  <div className="space-y-1.5 mb-3">
                    <div className="flex items-center text-gray-400 text-xs">
                      <FaMapMarkerAlt className="mr-1.5 text-purple-400 text-xs" />
                      {event.venue.name},{event.venue.address},City:{event.venue.city}
                    </div>
                    <div className="flex items-center text-gray-400 text-xs">
                      <FaCalendarAlt className="mr-1.5 text-purple-400 text-xs" />
                      {event.date}
                    </div>
                    <div className="flex items-center text-gray-400 text-xs">
                      <FaClock className="mr-1.5 text-purple-400 text-xs" />
                      {event.time}
                    </div>
                  </div>

                  {/* Artist */}
                  <div className="mb-3">
                    <span className="text-xs text-gray-500 block mb-0.5">Artist</span>
                    <span className="text-xs text-white line-clamp-1">{event.artist}</span>
                  </div>

                  {/* Book Button */}
                  <Link
                    to={`/event/${event.id}`}
                    className="block w-full py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-medium text-center rounded-lg hover:shadow-lg hover:shadow-purple-500/30 transition-all"
                  >
                    Book Now
                  </Link>
                </div>
              </motion.div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default TrendingEvents;