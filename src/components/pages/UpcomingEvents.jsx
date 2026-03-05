// pages/UpcomingEvents.jsx
import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaCalendarAlt, FaMapMarkerAlt, FaClock, FaTicketAlt,
  FaArrowRight, FaSearch, FaChevronLeft, FaChevronRight, 
  FaStar, FaHeart, FaFilter, FaTimes,
  FaSortAmountDown, FaSortAmountUp, FaRegHeart,
  FaBolt, FaCrown, FaMapPin, FaMicrophoneAlt,
  FaRupeeSign, FaInfoCircle, FaSlidersH,
  FaChevronDown, FaCalendarCheck, FaMusic, FaTheaterMasks,
  FaCity, FaTag, FaPercent, FaFire, FaGuitar, FaApple, FaGooglePlay
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { HiSparkles, HiOutlineFilter } from "react-icons/hi";
import axios from 'axios';

const UpcomingEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedCity, setSelectedCity] = useState('all');
  const [selectedDate, setSelectedDate] = useState('all');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 10000 });
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('asc');
  const [wishlist, setWishlist] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [searchSuggestions, setSearchSuggestions] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [pagination, setPagination] = useState({
    total: 0,
    pages: 1,
    currentPage: 1,
    limit: 6
  });

  const api = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/';

  // Fetch upcoming events from API
  async function fetchUpcomingEvents() {
    setLoading(true);
    try {
      const params = {
        limit: pagination.limit,
        page: currentPage
      };

      // Search
      if (searchQuery) {
        params.search = searchQuery;
      }

      // Category
      if (selectedCategory !== "all") {
        params.category = selectedCategory;
      }

      // City
      if (selectedCity !== "all") {
        params.city = selectedCity;
      }

      // Price
      if (priceRange.min > 0) {
        params.minPrice = priceRange.min;
      }
      if (priceRange.max < 10000) {
        params.maxPrice = priceRange.max;
      }

      // Date filter
      if (selectedDate !== "all") {
        params.date = selectedDate;
      }

      // Sort
      if (sortBy) {
        params.sort = sortBy;
        params.sortOrder = sortOrder;
      }

      console.log("API Params =>", params);

      const res = await axios.get(`${api}events/upcoming`, { params });

      console.log("Events Response =>", res.data.data);

      if (res.data.success) {
        setEvents(res.data.data || []);
        setPagination({
          total: res.data.data.pagination?.total || 0,
          pages: res.data.data.pagination?.pages || 1,
          currentPage: res.data.data.pagination?.currentPage || 1,
          limit: res.data.data.pagination?.limit || 6
        });
      }

    } catch (error) {
      console.error("Error fetching upcoming events:", error);
    } finally {
      setLoading(false);
    }
  }

  // Fetch events when dependencies change
  useEffect(() => {
    fetchUpcomingEvents();
  }, [
    currentPage,
    searchQuery,
    selectedCategory,
    selectedCity,
    selectedDate,
    priceRange,
    sortBy,
    sortOrder
  ]);

  // Get unique cities from events
  const availableCities = useMemo(() => {
    const cities = events.map(event => event.venue?.city).filter(Boolean);
    return [...new Set(cities)];
  }, [events]);

  // Categories with counts from actual data
  const categories = useMemo(() => {
    const categoryCounts = {};
    events.forEach(event => {
      const cat = event.category;
      categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;
    });

    return [
      { id: 'all', name: 'All Events', icon: '🎪', color: 'from-gray-500 to-gray-600', count: events.length },
      { id: 'concert', name: 'Concerts', icon: '🎵', color: 'from-purple-500 to-pink-500', count: categoryCounts['concert'] || 0 },
      { id: 'sports', name: 'Sports', icon: '🏏', color: 'from-orange-500 to-red-500', count: categoryCounts['sports'] || 0 },
      { id: 'festival', name: 'Festivals', icon: '🎪', color: 'from-fuchsia-500 to-pink-500', count: categoryCounts['festival'] || 0 },
      { id: 'theater', name: 'Theater', icon: '🎭', color: 'from-amber-500 to-yellow-500', count: categoryCounts['theater'] || 0 },
      { id: 'conference', name: 'Conferences', icon: '💼', color: 'from-blue-500 to-cyan-500', count: categoryCounts['conference'] || 0 },
      { id: 'comedy', name: 'Comedy', icon: '😂', color: 'from-yellow-500 to-orange-500', count: categoryCounts['comedy'] || 0 },
      { id: 'exhibition', name: 'Exhibitions', icon: '🎨', color: 'from-teal-500 to-emerald-500', count: categoryCounts['exhibition'] || 0 }
    ];
  }, [events]);

  // Cities with counts
  const cities = useMemo(() => {
    const cityCounts = {};
    events.forEach(event => {
      const city = event.venue?.city;
      if (city) {
        cityCounts[city] = (cityCounts[city] || 0) + 1;
      }
    });

    const cityList = Object.entries(cityCounts).map(([name, count]) => ({
      id: name,
      name: name,
      icon: '🏙️',
      color: 'from-purple-500 to-pink-500',
      count
    }));

    return [
      { id: 'all', name: 'All Cities', icon: '🌍', color: 'from-gray-500 to-gray-600', count: events.length },
      ...cityList
    ];
  }, [events]);

  // Date filter options
  const dateOptions = [
    { id: 'all', name: 'All Dates', icon: '📅' },
    { id: 'today', name: 'Today', icon: '🔴' },
    { id: 'tomorrow', name: 'Tomorrow', icon: '⭐' },
    { id: 'this-week', name: 'This Week', icon: '📆' },
    { id: 'this-weekend', name: 'This Weekend', icon: '🎉' },
    { id: 'next-week', name: 'Next Week', icon: '⏭️' },
    { id: 'this-month', name: 'This Month', icon: '📅' },
    { id: 'next-month', name: 'Next Month', icon: '📅' }
  ];

  // Sort options
  const sortOptions = [
    { value: 'date', label: 'Date', icon: '📅' },
    { value: 'price', label: 'Price', icon: '💰' },
    { value: 'rating', label: 'Rating', icon: '⭐' },
    { value: 'popular', label: 'Popularity', icon: '👥' },
    { value: 'discount', label: 'Discount', icon: '🏷️' }
  ];

  // Format date function
  const formatEventDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  // Format day and month
  const getEventDayMonth = (dateString) => {
    const date = new Date(dateString);
    return {
      day: date.getDate().toString().padStart(2, '0'),
      month: date.toLocaleString('en-US', { month: 'short' }).toUpperCase()
    };
  };

  // Calculate discounted price
  const getDiscountedPrice = (price, discount) => {
    if (!discount) return price;
    return price - (price * discount) / 100;
  };

  // Handle page change
  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Save recent search
  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim() && !recentSearches.includes(query)) {
      setRecentSearches(prev => [query, ...prev].slice(0, 5));
    }
    setShowSuggestions(false);
  };

  // Generate search suggestions
  useEffect(() => {
    if (searchQuery) {
      const suggestions = [];
      const searchLower = searchQuery.toLowerCase();
      
      events.forEach(event => {
        if (event.title?.toLowerCase().includes(searchLower) && !suggestions.includes(event.title)) {
          suggestions.push(event.title);
        }
        if (event.artist?.toLowerCase().includes(searchLower) && !suggestions.includes(event.artist)) {
          suggestions.push(event.artist);
        }
        if (event.venue?.city?.toLowerCase().includes(searchLower) && !suggestions.includes(event.venue.city)) {
          suggestions.push(event.venue.city);
        }
      });
      
      setSearchSuggestions(suggestions.slice(0, 5));
    }
  }, [searchQuery, events]);

  // Loading skeleton
  if (loading && events.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1,2,3,4,5,6].map(i => (
              <div key={i} className="bg-white/5 rounded-2xl overflow-hidden animate-pulse">
                <div className="h-48 bg-white/10"></div>
                <div className="p-4 space-y-3">
                  <div className="h-4 bg-white/10 rounded w-1/3"></div>
                  <div className="h-6 bg-white/10 rounded w-3/4"></div>
                  <div className="space-y-2">
                    <div className="h-4 bg-white/10 rounded"></div>
                    <div className="h-4 bg-white/10 rounded"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      
      {/* 🎪 HERO SECTION */}
      <div className="relative overflow-hidden py-16 px-4">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-[blob_7s_infinite]"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-[blob_7s_infinite_2s]"></div>
          <div className="absolute top-40 left-40 w-80 h-80 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-[blob_7s_infinite_4s]"></div>
        </div>

        <div className="relative max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="inline-block p-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl shadow-2xl mb-6"
            >
              <FaCalendarAlt className="text-white text-3xl" />
            </motion.div>

            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
              Discover Amazing{' '}
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Events
              </span>
            </h1>
            
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Find and book the best concerts, sports, festivals, and more
            </p>
          </motion.div>

          {/* 🔍 SEARCH BAR */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-3xl mx-auto relative"
          >
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-300"></div>
              
              <div className="relative">
                <div className="relative flex items-center bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 shadow-2xl">
                  <FaSearch className="absolute left-5 text-gray-400 text-lg" />
                  
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setShowSuggestions(true);
                      setCurrentPage(1);
                    }}
                    onFocus={() => setShowSuggestions(true)}
                    placeholder="Search by event name, artist, city..."
                    className="w-full bg-transparent py-5 pl-14 pr-24 text-white placeholder-gray-400 focus:outline-none text-lg"
                  />
                  
                  <div className="absolute right-2 flex items-center gap-2">
                    {searchQuery && (
                      <button
                        onClick={() => {
                          setSearchQuery('');
                          setShowSuggestions(false);
                        }}
                        className="p-2 hover:bg-white/10 rounded-xl transition-colors"
                      >
                        <FaTimes className="text-gray-400" />
                      </button>
                    )}
                    
                    <button
                      onClick={() => setShowFilters(!showFilters)}
                      className={`p-2 rounded-xl transition-all ${
                        showFilters 
                          ? 'bg-purple-500 text-white' 
                          : 'hover:bg-white/10 text-gray-400'
                      }`}
                    >
                      <FaSlidersH />
                    </button>
                  </div>
                </div>

                {/* Search Suggestions */}
                <AnimatePresence>
                  {showSuggestions && searchQuery && searchSuggestions.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute top-full left-0 right-0 mt-2 bg-slate-800/90 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl overflow-hidden z-50"
                    >
                      <div className="p-3">
                        <div className="text-xs text-gray-400 mb-2">SUGGESTIONS</div>
                        {searchSuggestions.map((suggestion, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleSearch(suggestion)}
                            className="w-full text-left px-3 py-2 hover:bg-white/5 rounded-lg text-gray-300 text-sm flex items-center gap-2"
                          >
                            <FaSearch className="text-xs text-gray-500" />
                            {suggestion}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Search Stats */}
            {searchQuery && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-3 text-sm text-gray-400"
              >
                Found {pagination.total} events matching "{searchQuery}"
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>

      {/* 🎯 FILTER SECTION */}
      <div className="sticky top-0 z-30 bg-slate-900/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-3">
          
          {/* Main Filter Bar */}
          <div className="flex items-center justify-between">
            {/* Left Side - Category Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide flex-1">
              {categories.slice(0, 5).map(cat => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    setCurrentPage(1);
                  }}
                  className={`relative px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                    selectedCategory === cat.id
                      ? `bg-gradient-to-r ${cat.color} text-white shadow-lg`
                      : 'bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10'
                  }`}
                >
                  <span className="mr-2">{cat.icon}</span>
                  {cat.name}
                  {cat.count > 0 && (
                    <span className={`ml-2 px-1.5 py-0.5 rounded-md text-xs ${
                      selectedCategory === cat.id ? 'bg-white/20' : 'bg-white/10'
                    }`}>
                      {cat.count}
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* Right Side - Actions */}
            <div className="flex items-center gap-2 ml-4">
              {/* Sort Button */}
              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setCurrentPage(1);
                }}
                className="px-4 py-2.5 bg-white/5 hover:bg-white/10 rounded-xl text-sm text-gray-300 border border-white/10 focus:outline-none"
              >
                {sortOptions.map(option => (
                  <option key={option.value} value={option.value} className="bg-gray-900">
                    {option.icon} {option.label}
                  </option>
                ))}
              </select>

              {/* Sort Order Toggle */}
              <button
                onClick={() => {
                  setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
                  setCurrentPage(1);
                }}
                className="p-2.5 bg-white/5 hover:bg-white/10 rounded-xl text-gray-300 border border-white/10"
              >
                {sortOrder === 'asc' ? <FaSortAmountDown /> : <FaSortAmountUp />}
              </button>

              {/* Filter Toggle Button */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  showFilters
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                    : 'bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10'
                }`}
              >
                <FaSlidersH className={`text-sm ${showFilters ? 'rotate-180' : ''} transition-transform duration-300`} />
                <span className="hidden sm:inline">Filters</span>
              </button>
            </div>
          </div>

          {/* Active Filters */}
          <AnimatePresence>
            {(selectedCategory !== 'all' || selectedCity !== 'all' || selectedDate !== 'all' || searchQuery) && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-3 pt-3 border-t border-white/10"
              >
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs text-gray-500">Active filters:</span>
                  
                  {selectedCategory !== 'all' && (
                    <motion.span
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-purple-500/20 text-purple-300 border border-purple-500/30 backdrop-blur-sm"
                    >
                      <span>{categories.find(c => c.id === selectedCategory)?.icon}</span>
                      <span>{selectedCategory}</span>
                      <button
                        onClick={() => {
                          setSelectedCategory('all');
                          setCurrentPage(1);
                        }}
                        className="ml-1 hover:text-white transition-colors"
                      >
                        <FaTimes className="text-[10px]" />
                      </button>
                    </motion.span>
                  )}
                  
                  {selectedCity !== 'all' && (
                    <motion.span
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/30 backdrop-blur-sm"
                    >
                      <span>📍</span>
                      <span>{selectedCity}</span>
                      <button
                        onClick={() => {
                          setSelectedCity('all');
                          setCurrentPage(1);
                        }}
                        className="ml-1 hover:text-white transition-colors"
                      >
                        <FaTimes className="text-[10px]" />
                      </button>
                    </motion.span>
                  )}
                  
                  {selectedDate !== 'all' && (
                    <motion.span
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-blue-500/20 text-blue-300 border border-blue-500/30 backdrop-blur-sm"
                    >
                      <span>📅</span>
                      <span>{dateOptions.find(d => d.id === selectedDate)?.name}</span>
                      <button
                        onClick={() => {
                          setSelectedDate('all');
                          setCurrentPage(1);
                        }}
                        className="ml-1 hover:text-white transition-colors"
                      >
                        <FaTimes className="text-[10px]" />
                      </button>
                    </motion.span>
                  )}
                  
                  {searchQuery && (
                    <motion.span
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-amber-500/20 text-amber-300 border border-amber-500/30 backdrop-blur-sm"
                    >
                      <span>🔍</span>
                      <span>"{searchQuery}"</span>
                      <button
                        onClick={() => {
                          setSearchQuery('');
                          setCurrentPage(1);
                        }}
                        className="ml-1 hover:text-white transition-colors"
                      >
                        <FaTimes className="text-[10px]" />
                      </button>
                    </motion.span>
                  )}
                  
                  <button
                    onClick={() => {
                      setSelectedCategory('all');
                      setSelectedCity('all');
                      setSelectedDate('all');
                      setSearchQuery('');
                      setPriceRange({ min: 0, max: 10000 });
                      setCurrentPage(1);
                    }}
                    className="text-xs text-gray-400 hover:text-white px-2 py-1 hover:bg-white/5 rounded-lg transition"
                  >
                    Clear all
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Filter Drawer */}
      <AnimatePresence>
        {showFilters && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowFilters(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            />
            
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-gradient-to-br from-slate-900 via-purple-900/50 to-slate-900 backdrop-blur-xl border-l border-white/10 shadow-2xl z-50 overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                    <FaSlidersH className="text-purple-400" />
                    Filters
                  </h2>
                  <button
                    onClick={() => setShowFilters(false)}
                    className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
                  >
                    <FaTimes />
                  </button>
                </div>

                <div className="space-y-6">
                  
                  {/* Category Filter */}
                  <div>
                    <h3 className="text-sm font-medium text-white mb-3 flex items-center gap-2">
                      <span className="w-1 h-4 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full"></span>
                      Category
                    </h3>
                    <div className="grid grid-cols-2 gap-2">
                      {categories.filter(c => c.id !== 'all').map(cat => (
                        <button
                          key={cat.id}
                          onClick={() => {
                            setSelectedCategory(cat.id);
                            setCurrentPage(1);
                            setShowFilters(false);
                          }}
                          className={`relative p-3 rounded-xl text-left transition-all overflow-hidden ${
                            selectedCategory === cat.id
                              ? `bg-gradient-to-r ${cat.color} text-white shadow-lg`
                              : 'bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span className="text-xl">{cat.icon}</span>
                            <div>
                              <div className="text-sm font-medium">{cat.name}</div>
                              <div className="text-xs opacity-70">{cat.count} events</div>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* City Filter */}
                  <div>
                    <h3 className="text-sm font-medium text-white mb-3 flex items-center gap-2">
                      <span className="w-1 h-4 bg-gradient-to-b from-blue-500 to-cyan-500 rounded-full"></span>
                      City
                    </h3>
                    <div className="relative">
                      <select
                        value={selectedCity}
                        onChange={(e) => {
                          setSelectedCity(e.target.value);
                          setCurrentPage(1);
                        }}
                        className="w-full appearance-none bg-white/5 border border-white/10 rounded-xl px-4 py-3 pl-10 pr-10 text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                      >
                        {cities.map(city => (
                          <option key={city.id} value={city.id} className="bg-gray-900">
                            {city.icon} {city.name} ({city.count})
                          </option>
                        ))}
                      </select>
                      <FaCity className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <FaChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs" />
                    </div>
                  </div>

                  {/* Date Filter */}
                  <div>
                    <h3 className="text-sm font-medium text-white mb-3 flex items-center gap-2">
                      <span className="w-1 h-4 bg-gradient-to-b from-amber-500 to-orange-500 rounded-full"></span>
                      Date
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {dateOptions.map(date => (
                        <button
                          key={date.id}
                          onClick={() => {
                            setSelectedDate(date.id);
                            setCurrentPage(1);
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                            selectedDate === date.id
                              ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg'
                              : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                          }`}
                        >
                          <span className="mr-1">{date.icon}</span>
                          {date.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price Range */}
                  <div>
                    <h3 className="text-sm font-medium text-white mb-3 flex items-center gap-2">
                      <span className="w-1 h-4 bg-gradient-to-b from-green-500 to-emerald-500 rounded-full"></span>
                      Price Range (₹{priceRange.min} - ₹{priceRange.max})
                    </h3>
                    <div className="space-y-4">
                      <div className="relative h-2">
                        <div className="absolute inset-0 bg-white/10 rounded-full"></div>
                        <input
                          type="range"
                          min="0"
                          max="10000"
                          step="100"
                          value={priceRange.min}
                          onChange={(e) => {
                            setPriceRange(prev => ({ ...prev, min: parseInt(e.target.value) }));
                            setCurrentPage(1);
                          }}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                        />
                        <input
                          type="range"
                          min="0"
                          max="10000"
                          step="100"
                          value={priceRange.max}
                          onChange={(e) => {
                            setPriceRange(prev => ({ ...prev, max: parseInt(e.target.value) }));
                            setCurrentPage(1);
                          }}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                        />
                        <div 
                          className="absolute h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                          style={{ 
                            left: `${(priceRange.min / 10000) * 100}%`,
                            width: `${((priceRange.max - priceRange.min) / 10000) * 100}%`
                          }}
                        ></div>
                      </div>
                      <div className="flex justify-between text-xs text-gray-400">
                        <span>Min: ₹{priceRange.min}</span>
                        <span>Max: ₹{priceRange.max}</span>
                      </div>
                    </div>
                  </div>

                  {/* Apply Filters Button */}
                  <button
                    onClick={() => setShowFilters(false)}
                    className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium rounded-xl shadow-lg hover:shadow-xl transition-all"
                  >
                    Apply Filters
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 📅 EVENTS GRID */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {events.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map((event, index) => {
                const { day, month } = getEventDayMonth(event.date);
                const finalPrice = getDiscountedPrice(event.ticketPrice, event.discount);
                
                return (
                  <motion.div
                    key={event._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ y: -5 }}
                    className="group bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden hover:border-purple-500/50 transition-all duration-300"
                  >
                    {/* Image Container */}
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={event.images?.[0] || 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=800'} 
                        alt={event.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      
                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"></div>
                      
                      {/* Date Badge */}
                      <div className="absolute top-3 right-3 text-center">
                        <div className="bg-black/60 backdrop-blur-sm rounded-lg px-3 py-1 border border-white/20">
                          <div className="text-lg font-bold text-white leading-none">{day}</div>
                          <div className="text-xs text-gray-300 uppercase">{month}</div>
                        </div>
                      </div>

                      {/* Category Tag */}
                      <div className="absolute bottom-3 left-3">
                        <span className="px-2 py-1 bg-purple-500/80 backdrop-blur-sm rounded-lg text-xs font-medium text-white">
                          {event.categoryIcon || '🎫'} {event.category}
                        </span>
                      </div>

                      {/* Wishlist Button */}
                      <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => {
                          if (wishlist.includes(event._id)) {
                            setWishlist(wishlist.filter(id => id !== event._id));
                          } else {
                            setWishlist([...wishlist, event._id]);
                          }
                        }}
                        className="absolute bottom-3 right-3 w-8 h-8 bg-black/50 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-pink-500 transition-colors border border-white/20"
                      >
                        <FaHeart className={`text-sm ${wishlist.includes(event._id) ? 'text-pink-500' : 'text-white'}`} />
                      </motion.button>
                    </div>

                    {/* Content */}
                    <div className="p-4">
                      {/* Title and Rating */}
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-lg font-semibold text-white line-clamp-1 flex-1">
                          {event.title}
                        </h3>
                        {event.rating > 0 && (
                          <div className="flex items-center gap-1 bg-white/10 px-2 py-1 rounded-lg">
                            <FaStar className="text-yellow-400 text-xs" />
                            <span className="text-xs text-white font-medium">{event.rating}</span>
                          </div>
                        )}
                      </div>

                      {/* Artist */}
                      {event.artist && (
                        <div className="mb-2">
                          <p className="text-sm text-purple-400">
                            <FaMicrophoneAlt className="inline mr-1 text-xs" />
                            {event.artist}
                          </p>
                        </div>
                      )}

                      {/* Location & Time */}
                      <div className="space-y-2 mb-3">
                        <div className="flex items-center text-gray-400 text-sm">
                          <FaMapPin className="mr-2 text-purple-400 text-xs" />
                          <span className="text-sm truncate">{event.venue?.name}</span>
                        </div>
                        <div className="flex items-center text-gray-400 text-sm">
                          <FaCalendarAlt className="mr-2 text-purple-400 text-xs" />
                          <span className="text-sm">{formatEventDate(event.date)} • {event.time}</span>
                        </div>
                      </div>

                      {/* Price and Action */}
                      <div className="flex items-center justify-between pt-2 border-t border-white/10">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xl font-bold text-white">
                              ₹{Math.round(finalPrice)}
                            </span>
                            {event.discount > 0 && (
                              <>
                                <span className="text-xs text-gray-400 line-through">
                                  ₹{event.ticketPrice}
                                </span>
                                <span className="text-xs text-green-400 bg-green-400/10 px-1.5 py-0.5 rounded">
                                  {event.discount}% OFF
                                </span>
                              </>
                            )}
                          </div>
                          <div className="text-xs text-gray-400">
                            {event.availableSeats} seats left
                          </div>
                        </div>

                        <Link
                          to={`/event/${event._id}`}
                          className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-medium rounded-xl hover:shadow-lg hover:shadow-purple-500/30 transition-all flex items-center gap-2"
                        >
                          Book
                          <FaArrowRight className="text-xs" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Pagination */}
            {pagination.pages > 1 && (
              <div className="flex justify-center mt-12">
                <div className="flex items-center gap-2 bg-white/5 backdrop-blur-sm rounded-xl p-1 border border-white/10">
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className={`w-10 h-10 rounded-lg flex items-center justify-center transition ${
                      currentPage === 1
                        ? 'text-gray-600 cursor-not-allowed'
                        : 'text-white hover:bg-white/10'
                    }`}
                  >
                    <FaChevronLeft />
                  </button>
                  
                  {[...Array(pagination.pages)].map((_, i) => (
                    <button
                      key={i}
                      onClick={() => handlePageChange(i + 1)}
                      className={`w-10 h-10 rounded-lg font-medium transition ${
                        currentPage === i + 1
                          ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                          : 'text-gray-400 hover:bg-white/10'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                  
                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === pagination.pages}
                    className={`w-10 h-10 rounded-lg flex items-center justify-center transition ${
                      currentPage === pagination.pages
                        ? 'text-gray-600 cursor-not-allowed'
                        : 'text-white hover:bg-white/10'
                    }`}
                  >
                    <FaChevronRight />
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          // No Results
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="inline-block p-6 bg-white/5 rounded-2xl mb-4">
              <FaSearch className="text-4xl text-gray-500" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">No events found</h3>
            <p className="text-gray-400 mb-4">Try adjusting your filters or search query</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setSelectedCity('all');
                setSelectedDate('all');
                setPriceRange({ min: 0, max: 10000 });
                setCurrentPage(1);
              }}
              className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl text-sm font-medium"
            >
              Clear all filters
            </button>
          </motion.div>
        )}
      </div>

      {/* App Banner */}
      <div className="max-w-7xl mx-auto px-4 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 overflow-hidden relative"
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-white rounded-full blur-3xl"></div>
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          </div>

          <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                <FaCrown className="text-white text-2xl" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-xl">Never Miss an Event!</h3>
                <p className="text-white/80">Get the app for exclusive offers and early access</p>
              </div>
            </div>
            
            <div className="flex gap-3">
              <button className="px-6 py-3 bg-black text-white rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-gray-900 transition hover:scale-105 active:scale-95">
                <FaApple className="text-lg" />
                App Store
              </button>
              
              <button className="px-6 py-3 bg-black text-white rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-gray-900 transition hover:scale-105 active:scale-95">
                <FaGooglePlay className="text-lg" />
                Play Store
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Styles */}
      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .line-clamp-1 {
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default UpcomingEvents;