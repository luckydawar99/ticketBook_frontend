// pages/Offers.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaTag, FaTicketAlt, FaPercent, FaStar, 
  FaClock, FaCalendarAlt, FaMapMarkerAlt,
  FaArrowRight, FaSearch, FaTimes, FaChevronDown,
  FaCrown, FaBolt, FaFire, FaGem, FaWallet,
  FaCreditCard, FaMobile, FaRupeeSign, FaCopy,
  FaShare, FaHeart, FaRegHeart, FaCheckCircle,
  FaTags, FaGift, FaRegClock, FaChevronRight,
  FaChevronLeft, FaInfoCircle, FaExclamationCircle,
  FaStore, FaMoneyBillWave, FaGooglePay, FaApplePay
} from 'react-icons/fa';
import { 
  SiPaytm, SiPhonepe, SiGooglepay, SiApplepay 
} from 'react-icons/si';
import { HiSparkles, HiLightningBolt, HiBadgeCheck } from 'react-icons/hi';
import { Link } from 'react-router-dom';

const Offers = () => {
  // State Management
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedBank, setSelectedBank] = useState('all');
  const [copiedCode, setCopiedCode] = useState(null);
  const [savedOffers, setSavedOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('trending');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 10000 });
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedOffer, setSelectedOffer] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  // Real-time Offers Data
  const offers = [
    {
      id: 1,
      title: "Flat 30% Off on Concert Tickets",
      shortTitle: "Concert Special",
      description: "Get flat 30% off on all concert tickets including Coldplay, Ed Sheeran, and Arijit Singh. Valid on minimum ticket value of ₹2000.",
      terms: "Valid on first 1000 bookings. Cannot be combined with other offers. Maximum discount ₹5000.",
      code: "CONCERT30",
      discount: 30,
      discountType: "percentage",
      minOrder: 2000,
      maxDiscount: 5000,
      validFrom: "2026-03-01",
      validTill: "2026-03-31",
      daysLeft: 15,
      category: "concerts",
      categoryIcon: "🎵",
      bank: "all",
      paymentMethod: "all",
      image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=800",
      logo: "https://logo.clearbit.com/bookmyshow.com",
      bgGradient: "from-purple-600 to-pink-600",
      badge: "Limited Time",
      badgeColor: "amber",
      usedCount: 15234,
      limit: 50000,
      savedCount: 4532,
      trending: true,
      exclusive: false,
      new: true,
      bankLogos: ["hdfc", "icici", "sbi"],
      applicableOn: ["Coldplay", "Ed Sheeran", "Arijit Singh", "Diljit Dosanjh"],
      minTickets: 1,
      maxTickets: 10,
      createdAt: "2026-03-01",
      updatedAt: "2026-03-15"
    },
    {
      id: 2,
      title: "IPL 2026: 40% Off on Match Tickets",
      shortTitle: "IPL Special",
      description: "Special discount on all IPL 2026 matches. Get 40% off on tickets for MI, CSK, RCB matches.",
      terms: "Valid for all IPL matches. Maximum discount ₹3000 per transaction. Limited period offer.",
      code: "IPL40",
      discount: 40,
      discountType: "percentage",
      minOrder: 1500,
      maxDiscount: 3000,
      validFrom: "2026-03-15",
      validTill: "2026-04-15",
      daysLeft: 30,
      category: "sports",
      categoryIcon: "🏏",
      bank: "all",
      paymentMethod: "all",
      image: "https://images.unsplash.com/photo-1540748013346-97a9c0e3b47c?w=800",
      logo: "https://logo.clearbit.com/ipl.com",
      bgGradient: "from-orange-600 to-red-600",
      badge: "Popular",
      badgeColor: "green",
      usedCount: 23456,
      limit: 100000,
      savedCount: 6789,
      trending: true,
      exclusive: false,
      new: false,
      bankLogos: ["hdfc", "axis", "kotak"],
      applicableOn: ["MI vs CSK", "RCB vs KKR", "All Matches"],
      minTickets: 2,
      maxTickets: 8,
      createdAt: "2026-03-10"
    },
    {
      id: 3,
      title: "HDFC Bank Cashback Offer",
      shortTitle: "HDFC Cashback",
      description: "Get 25% instant cashback up to ₹750 on tickets above ₹999 using HDFC Bank Credit & Debit Cards.",
      terms: "Valid on HDFC Bank Credit, Debit, and PayZapp transactions. Cashback will be credited within 7 days.",
      code: "HDFC25",
      discount: 25,
      discountType: "cashback",
      minOrder: 999,
      maxDiscount: 750,
      validFrom: "2026-03-01",
      validTill: "2026-04-30",
      daysLeft: 45,
      category: "bank",
      categoryIcon: "🏦",
      bank: "HDFC",
      paymentMethod: "credit_card",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800",
      logo: "https://logo.clearbit.com/hdfcbank.com",
      bgGradient: "from-blue-600 to-cyan-600",
      badge: "Bank Offer",
      badgeColor: "blue",
      usedCount: 8765,
      limit: 25000,
      savedCount: 2345,
      trending: false,
      exclusive: true,
      new: true,
      bankLogos: ["hdfc"],
      applicableOn: ["All Events", "Movies", "Concerts"],
      minTickets: 1,
      maxTickets: 6,
      createdAt: "2026-03-05"
    },
    {
      id: 4,
      title: "Buy 1 Get 1 Free on Movies",
      shortTitle: "BOGO Movies",
      description: "Buy 1 Get 1 Free on all movie tickets. Valid on ICICI Bank Credit Cards. Maximum discount ₹500.",
      terms: "Offer valid on ICICI Bank Credit Cards. BOGO applicable on ticket of equal or lesser value.",
      code: "ICICIBOGO",
      discount: 50,
      discountType: "bogo",
      minOrder: 499,
      maxDiscount: 500,
      validFrom: "2026-03-01",
      validTill: "2026-05-31",
      daysLeft: 75,
      category: "movies",
      categoryIcon: "🎬",
      bank: "ICICI",
      paymentMethod: "credit_card",
      image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800",
      logo: "https://logo.clearbit.com/icicibank.com",
      bgGradient: "from-indigo-600 to-purple-600",
      badge: "BOGO",
      badgeColor: "purple",
      usedCount: 12345,
      limit: 50000,
      savedCount: 4321,
      trending: true,
      exclusive: true,
      new: false,
      bankLogos: ["icici"],
      applicableOn: ["All Movies", "PVR", "INOX", "Cinepolis"],
      minTickets: 2,
      maxTickets: 10,
      createdAt: "2026-03-01"
    },
    {
      id: 5,
      title: "Paytm Wallet Offer",
      shortTitle: "Paytm Discount",
      description: "Get ₹150 instant discount on tickets above ₹699 via Paytm Wallet. Valid for all events.",
      terms: "Offer valid for Paytm Wallet users. Transaction must be completed via Paytm Wallet.",
      code: "PAYTM150",
      discount: 150,
      discountType: "fixed",
      minOrder: 699,
      maxDiscount: 150,
      validFrom: "2026-03-01",
      validTill: "2026-04-15",
      daysLeft: 30,
      category: "wallet",
      categoryIcon: "📱",
      bank: "Paytm",
      paymentMethod: "wallet",
      image: "https://images.unsplash.com/photo-1556742044-3c52d6e88c62?w=800",
      logo: "https://logo.clearbit.com/paytm.com",
      bgGradient: "from-blue-500 to-blue-700",
      badge: "Wallet Offer",
      badgeColor: "blue",
      usedCount: 34567,
      limit: 100000,
      savedCount: 8765,
      trending: true,
      exclusive: false,
      new: true,
      bankLogos: ["paytm"],
      applicableOn: ["All Events", "Movies", "Sports"],
      minTickets: 1,
      maxTickets: 8,
      createdAt: "2026-03-12"
    },
    {
      id: 6,
      title: "Student Discount",
      shortTitle: "Student Special",
      description: "Exclusive 20% discount for students. Verify with your student ID or edu email.",
      terms: "Valid for students only. Verification required at the time of booking or at venue.",
      code: "STUDENT20",
      discount: 20,
      discountType: "percentage",
      minOrder: 500,
      maxDiscount: 1000,
      validFrom: "2026-03-01",
      validTill: "2026-06-30",
      daysLeft: 105,
      category: "special",
      categoryIcon: "🎓",
      bank: "all",
      paymentMethod: "all",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800",
      logo: "https://logo.clearbit.com/university.com",
      bgGradient: "from-emerald-600 to-teal-600",
      badge: "Student",
      badgeColor: "emerald",
      usedCount: 5678,
      limit: 20000,
      savedCount: 1234,
      trending: false,
      exclusive: true,
      new: true,
      bankLogos: [],
      applicableOn: ["Selected Events", "Workshops", "Seminars"],
      minTickets: 1,
      maxTickets: 4,
      createdAt: "2026-03-08"
    },
    {
      id: 7,
      title: "Weekend Comedy Special",
      shortTitle: "Comedy Weekend",
      description: "Flat 35% off on all comedy shows and standup events this weekend.",
      terms: "Valid for Friday to Sunday shows. Cannot be combined with other offers.",
      code: "WEEKEND35",
      discount: 35,
      discountType: "percentage",
      minOrder: 1000,
      maxDiscount: 2000,
      validFrom: "2026-03-15",
      validTill: "2026-06-30",
      daysLeft: 105,
      category: "comedy",
      categoryIcon: "😂",
      bank: "all",
      paymentMethod: "all",
      image: "https://images.unsplash.com/photo-1527224857830-43a7acc85260?w=800",
      logo: "https://logo.clearbit.com/comedy.com",
      bgGradient: "from-yellow-600 to-orange-600",
      badge: "Weekend",
      badgeColor: "orange",
      usedCount: 9876,
      limit: 30000,
      savedCount: 3456,
      trending: true,
      exclusive: false,
      new: false,
      bankLogos: ["hdfc", "icici", "axis"],
      applicableOn: ["All Comedy Shows", "Stand-up", "Improv"],
      minTickets: 2,
      maxTickets: 8,
      createdAt: "2026-03-01"
    },
    {
      id: 8,
      title: "First Time User Offer",
      shortTitle: "Welcome Offer",
      description: "New to our platform? Get 50% off on your first booking up to ₹1000.",
      terms: "Valid for first-time users only. One time use per user. Minimum order ₹500.",
      code: "WELCOME50",
      discount: 50,
      discountType: "percentage",
      minOrder: 500,
      maxDiscount: 1000,
      validFrom: "2026-01-01",
      validTill: "2026-12-31",
      daysLeft: 260,
      category: "special",
      categoryIcon: "🎉",
      bank: "all",
      paymentMethod: "all",
      image: "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800",
      logo: "https://logo.clearbit.com/eventhub.com",
      bgGradient: "from-pink-600 to-rose-600",
      badge: "New User",
      badgeColor: "pink",
      usedCount: 45678,
      limit: 100000,
      savedCount: 12345,
      trending: true,
      exclusive: true,
      new: true,
      bankLogos: [],
      applicableOn: ["All Events", "All Categories"],
      minTickets: 1,
      maxTickets: 4,
      createdAt: "2026-01-01"
    },
    {
      id: 9,
      title: "Axis Bank Unlimited",
      shortTitle: "Axis Unlimited",
      description: "15% unlimited cashback on all events with Axis Bank Credit Cards. No upper limit!",
      terms: "Valid on Axis Bank Credit Cards. Cashback credited within 7 working days.",
      code: "AXIS15",
      discount: 15,
      discountType: "percentage",
      minOrder: 1000,
      maxDiscount: null,
      validFrom: "2026-03-01",
      validTill: "2026-04-30",
      daysLeft: 45,
      category: "bank",
      categoryIcon: "🏦",
      bank: "AXIS",
      paymentMethod: "credit_card",
      image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800",
      logo: "https://logo.clearbit.com/axisbank.com",
      bgGradient: "from-red-600 to-pink-600",
      badge: "No Limit",
      badgeColor: "red",
      usedCount: 6543,
      limit: null,
      savedCount: 2341,
      trending: false,
      exclusive: true,
      new: false,
      bankLogos: ["axis"],
      applicableOn: ["All Events", "Premium Events"],
      minTickets: 1,
      maxTickets: 10,
      createdAt: "2026-03-05"
    },
    {
      id: 10,
      title: "Group Booking Offer",
      shortTitle: "Group Discount",
      description: "Book 5 tickets and pay for only 4. Perfect for group outings and family events.",
      terms: "Valid for group bookings of 5 or more tickets. Maximum discount ₹5000.",
      code: "GROUP5",
      discount: 20,
      discountType: "percentage",
      minOrder: 5,
      maxDiscount: 5000,
      validFrom: "2026-03-01",
      validTill: "2026-05-31",
      daysLeft: 75,
      category: "special",
      categoryIcon: "👥",
      bank: "all",
      paymentMethod: "all",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800",
      logo: "https://logo.clearbit.com/group.com",
      bgGradient: "from-purple-600 to-indigo-600",
      badge: "Group",
      badgeColor: "indigo",
      usedCount: 3456,
      limit: 10000,
      savedCount: 987,
      trending: false,
      exclusive: false,
      new: true,
      bankLogos: ["all"],
      applicableOn: ["All Events", "Family Shows"],
      minTickets: 5,
      maxTickets: 20,
      createdAt: "2026-03-15"
    }
  ];

  // Categories with real counts
  const categories = [
    { id: 'all', name: 'All Offers', icon: '🎁', count: offers.length, color: 'gray' },
    { id: 'concerts', name: 'Concerts', icon: '🎵', count: offers.filter(o => o.category === 'concerts').length, color: 'purple' },
    { id: 'sports', name: 'Sports', icon: '🏏', count: offers.filter(o => o.category === 'sports').length, color: 'orange' },
    { id: 'movies', name: 'Movies', icon: '🎬', count: offers.filter(o => o.category === 'movies').length, color: 'indigo' },
    { id: 'comedy', name: 'Comedy', icon: '😂', count: offers.filter(o => o.category === 'comedy').length, color: 'yellow' },
    { id: 'bank', name: 'Bank Offers', icon: '🏦', count: offers.filter(o => o.category === 'bank').length, color: 'blue' },
    { id: 'wallet', name: 'Wallets', icon: '📱', count: offers.filter(o => o.category === 'wallet').length, color: 'cyan' },
    { id: 'special', name: 'Special', icon: '✨', count: offers.filter(o => o.category === 'special').length, color: 'pink' }
  ];

  // Bank filters
  const banks = [
    { id: 'all', name: 'All Banks', icon: '🏦' },
    { id: 'hdfc', name: 'HDFC Bank', icon: 'H' },
    { id: 'icici', name: 'ICICI Bank', icon: 'I' },
    { id: 'axis', name: 'Axis Bank', icon: 'A' },
    { id: 'sbi', name: 'SBI', icon: 'S' },
    { id: 'kotak', name: 'Kotak', icon: 'K' },
    { id: 'paytm', name: 'Paytm', icon: 'P' },
    { id: 'phonepe', name: 'PhonePe', icon: 'P' },
    { id: 'gpay', name: 'Google Pay', icon: 'G' }
  ];

  // Filter offers based on criteria
  const filteredOffers = offers.filter(offer => {
    if (selectedCategory !== 'all' && offer.category !== selectedCategory) return false;
    if (selectedBank !== 'all' && !offer.bankLogos.includes(selectedBank) && offer.bank !== selectedBank) return false;
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return offer.title.toLowerCase().includes(query) || 
             offer.code.toLowerCase().includes(query) ||
             offer.description.toLowerCase().includes(query);
    }
    return true;
  });

  // Sort offers
  const sortedOffers = [...filteredOffers].sort((a, b) => {
    switch(sortBy) {
      case 'trending':
        return (b.trending ? 1 : 0) - (a.trending ? 1 : 0);
      case 'discount':
        return b.discount - a.discount;
      case 'popular':
        return b.usedCount - a.usedCount;
      case 'expiry':
        return a.daysLeft - b.daysLeft;
      case 'newest':
        return new Date(b.createdAt) - new Date(a.createdAt);
      default:
        return 0;
    }
  });

  // Pagination
  const itemsPerPage = 6;
  const totalPages = Math.ceil(sortedOffers.length / itemsPerPage);
  const currentOffers = sortedOffers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Copy code function
  const copyCode = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  // Toggle save offer
  const toggleSave = (offerId) => {
    if (savedOffers.includes(offerId)) {
      setSavedOffers(savedOffers.filter(id => id !== offerId));
    } else {
      setSavedOffers([...savedOffers, offerId]);
    }
  };

  // Loading effect
  useEffect(() => {
    setTimeout(() => setLoading(false), 800);
  }, []);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory, selectedBank, sortBy]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        {/* Skeleton Loading */}
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1,2,3,4,5,6].map(i => (
              <div key={i} className="bg-white/5 rounded-2xl overflow-hidden animate-pulse">
                <div className="h-40 bg-white/10"></div>
                <div className="p-4 space-y-3">
                  <div className="h-6 bg-white/10 rounded w-3/4"></div>
                  <div className="h-4 bg-white/10 rounded w-full"></div>
                  <div className="h-4 bg-white/10 rounded w-2/3"></div>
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
      
      {/* Header with Stats */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                Exclusive Offers
              </h1>
              <p className="text-purple-100">
                Save big on your favorite events with these amazing deals
              </p>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-white">{offers.length}+</div>
                <div className="text-sm text-purple-200">Active Offers</div>
              </div>
              <div className="w-px h-10 bg-white/30"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">
                  ₹{offers.reduce((acc, offer) => acc + (offer.maxDiscount || 0), 0).toLocaleString()}+
                </div>
                <div className="text-sm text-purple-200">Max Savings</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="sticky top-0 z-30 bg-slate-900/95 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search offers by name or code..."
                className="w-full bg-white/10 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                >
                  <FaTimes />
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50"
            >
              <option value="trending" className="bg-gray-900">🔥 Trending</option>
              <option value="discount" className="bg-gray-900">💰 Highest Discount</option>
              <option value="popular" className="bg-gray-900">⭐ Most Used</option>
              <option value="expiry" className="bg-gray-900">⏰ Expiring Soon</option>
              <option value="newest" className="bg-gray-900">🆕 Newest First</option>
            </select>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`px-4 py-3 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
                showFilters 
                  ? 'bg-purple-500 text-white' 
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              <FaTags />
              Filters
              {(selectedCategory !== 'all' || selectedBank !== 'all') && (
                <span className="w-5 h-5 bg-pink-500 rounded-full text-xs flex items-center justify-center text-white">
                  {(selectedCategory !== 'all' ? 1 : 0) + (selectedBank !== 'all' ? 1 : 0)}
                </span>
              )}
            </button>
          </div>

          {/* Expanded Filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="pt-4 mt-4 border-t border-white/10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Category Filter */}
                    <div>
                      <label className="block text-xs text-gray-400 mb-2">CATEGORY</label>
                      <div className="flex flex-wrap gap-2">
                        {categories.map(cat => (
                          <button
                            key={cat.id}
                            onClick={() => setSelectedCategory(cat.id)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                              selectedCategory === cat.id
                                ? `bg-${cat.color}-500 text-white`
                                : 'bg-white/10 text-gray-400 hover:bg-white/20'
                            }`}
                          >
                            {cat.icon} {cat.name} ({cat.count})
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Bank Filter */}
                    <div>
                      <label className="block text-xs text-gray-400 mb-2">BANK / WALLET</label>
                      <div className="flex flex-wrap gap-2">
                        {banks.map(bank => (
                          <button
                            key={bank.id}
                            onClick={() => setSelectedBank(bank.id)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                              selectedBank === bank.id
                                ? 'bg-purple-500 text-white'
                                : 'bg-white/10 text-gray-400 hover:bg-white/20'
                            }`}
                          >
                            {bank.icon} {bank.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Category Pills */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? `bg-${cat.color}-500 text-white shadow-lg`
                  : 'bg-white/5 text-gray-400 hover:bg-white/10'
              }`}
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Offers Grid */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {currentOffers.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentOffers.map((offer, index) => (
                <motion.div
                  key={offer.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="group bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden hover:border-purple-500/50 transition-all duration-300 cursor-pointer"
                  onClick={() => {
                    setSelectedOffer(offer);
                    setShowDetails(true);
                  }}
                >
                  {/* Header with Gradient */}
                  <div className={`relative h-32 bg-gradient-to-r ${offer.bgGradient} p-4`}>
                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex gap-2">
                      {offer.new && (
                        <span className="px-2 py-1 bg-emerald-500 rounded-lg text-xs font-semibold text-white">
                          NEW
                        </span>
                      )}
                      {offer.trending && (
                        <span className="px-2 py-1 bg-orange-500 rounded-lg text-xs font-semibold text-white flex items-center gap-1">
                          <FaFire className="text-xs" /> Trending
                        </span>
                      )}
                    </div>

                    {/* Save Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSave(offer.id);
                      }}
                      className="absolute top-3 right-3 w-8 h-8 bg-black/30 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-pink-500/80 transition-colors"
                    >
                      {savedOffers.includes(offer.id) ? (
                        <FaHeart className="text-pink-500 text-sm" />
                      ) : (
                        <FaRegHeart className="text-white text-sm" />
                      )}
                    </button>

                    {/* Discount Badge */}
                    <div className="absolute bottom-3 left-4">
                      <div className="text-2xl font-bold text-white">
                        {offer.discountType === 'percentage' && `${offer.discount}% OFF`}
                        {offer.discountType === 'fixed' && `₹${offer.discount} OFF`}
                        {offer.discountType === 'cashback' && `${offer.discount}% Cashback`}
                        {offer.discountType === 'bogo' && 'BOGO'}
                      </div>
                    </div>

                    {/* Category Icon */}
                    <div className="absolute bottom-3 right-4 text-2xl opacity-50">
                      {offer.categoryIcon}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    {/* Title & Code */}
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-lg font-semibold text-white line-clamp-1 flex-1">
                        {offer.shortTitle}
                      </h3>
                      <span className={`px-2 py-1 bg-${offer.badgeColor}-500/20 text-${offer.badgeColor}-300 rounded-lg text-xs font-medium`}>
                        {offer.badge}
                      </span>
                    </div>

                    <p className="text-sm text-gray-400 mb-3 line-clamp-2">
                      {offer.description}
                    </p>

                    {/* Details */}
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-xs text-gray-400">
                        <FaRupeeSign className="mr-1.5 text-purple-400" />
                        Min. ₹{offer.minOrder} • Max. ₹{offer.maxDiscount || 'No Limit'}
                      </div>
                      <div className="flex items-center text-xs text-gray-400">
                        <FaClock className="mr-1.5 text-purple-400" />
                        {offer.daysLeft} days left • {offer.usedCount.toLocaleString()} used
                      </div>
                    </div>

                    {/* Code & Action */}
                    <div className="flex items-center gap-2">
                      <div className="flex-1 relative">
                        <div className="bg-white/10 border border-white/20 rounded-lg px-3 py-2 font-mono text-sm text-white">
                          {offer.code}
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            copyCode(offer.code);
                          }}
                          className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                        >
                          {copiedCode === offer.code ? (
                            <FaCheckCircle className="text-green-400" />
                          ) : (
                            <FaCopy />
                          )}
                        </button>
                      </div>
                      
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          window.location.href = '/events';
                        }}
                        className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-medium rounded-lg hover:shadow-lg hover:shadow-purple-500/30 transition-all"
                      >
                        Book
                      </button>
                    </div>

                    {/* Bank Icons */}
                    {offer.bankLogos.length > 0 && (
                      <div className="mt-3 flex items-center gap-2">
                        <span className="text-xs text-gray-500">Valid on:</span>
                        <div className="flex items-center gap-1">
                          {offer.bankLogos.includes('hdfc') && (
                            <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center text-[10px] text-white font-bold">H</div>
                          )}
                          {offer.bankLogos.includes('icici') && (
                            <div className="w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center text-[10px] text-white font-bold">I</div>
                          )}
                          {offer.bankLogos.includes('axis') && (
                            <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-[10px] text-white font-bold">A</div>
                          )}
                          {offer.bankLogos.includes('paytm') && (
                            <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center text-[10px] text-white font-bold">P</div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center mt-8">
                <div className="flex items-center gap-2 bg-white/5 rounded-xl p-1">
                  <button
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      currentPage === 1
                        ? 'text-gray-600 cursor-not-allowed'
                        : 'text-white hover:bg-white/10'
                    }`}
                  >
                    <FaChevronLeft />
                  </button>
                  
                  {[...Array(totalPages)].map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentPage(i + 1)}
                      className={`w-10 h-10 rounded-lg font-medium ${
                        currentPage === i + 1
                          ? 'bg-purple-500 text-white'
                          : 'text-gray-400 hover:bg-white/10'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                  
                  <button
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      currentPage === totalPages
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
          <div className="text-center py-16">
            <div className="inline-block p-6 bg-white/5 rounded-2xl mb-4">
              <FaGift className="text-4xl text-gray-500" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">No offers found</h3>
            <p className="text-gray-400 mb-4">Try adjusting your search or filters</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setSelectedBank('all');
              }}
              className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl text-sm font-medium"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>

      {/* Offer Details Modal */}
      <AnimatePresence>
        {showDetails && selectedOffer && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDetails(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-gradient-to-br from-slate-900 to-purple-900 rounded-2xl border border-white/10 shadow-2xl z-50 overflow-hidden"
            >
              <div className={`h-32 bg-gradient-to-r ${selectedOffer.bgGradient} p-6 relative`}>
                <button
                  onClick={() => setShowDetails(false)}
                  className="absolute top-4 right-4 w-8 h-8 bg-black/30 backdrop-blur-sm rounded-lg flex items-center justify-center text-white hover:bg-black/50"
                >
                  <FaTimes />
                </button>
                <div className="text-3xl font-bold text-white mt-8">
                  {selectedOffer.discountType === 'percentage' && `${selectedOffer.discount}% OFF`}
                  {selectedOffer.discountType === 'fixed' && `₹${selectedOffer.discount} OFF`}
                  {selectedOffer.discountType === 'cashback' && `${selectedOffer.discount}% Cashback`}
                  {selectedOffer.discountType === 'bogo' && 'Buy 1 Get 1 Free'}
                </div>
              </div>
              
              <div className="p-6">
                <h2 className="text-2xl font-bold text-white mb-2">{selectedOffer.title}</h2>
                <p className="text-gray-400 mb-4">{selectedOffer.description}</p>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-between py-2 border-b border-white/10">
                    <span className="text-gray-400">Offer Code</span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-purple-400 font-bold">{selectedOffer.code}</span>
                      <button
                        onClick={() => copyCode(selectedOffer.code)}
                        className="text-gray-400 hover:text-white"
                      >
                        {copiedCode === selectedOffer.code ? (
                          <FaCheckCircle className="text-green-400" />
                        ) : (
                          <FaCopy />
                        )}
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between py-2 border-b border-white/10">
                    <span className="text-gray-400">Minimum Order</span>
                    <span className="text-white">₹{selectedOffer.minOrder}</span>
                  </div>
                  
                  <div className="flex items-center justify-between py-2 border-b border-white/10">
                    <span className="text-gray-400">Maximum Discount</span>
                    <span className="text-white">₹{selectedOffer.maxDiscount || 'No Limit'}</span>
                  </div>
                  
                  <div className="flex items-center justify-between py-2 border-b border-white/10">
                    <span className="text-gray-400">Valid Till</span>
                    <span className="text-white">{selectedOffer.validTill} ({selectedOffer.daysLeft} days left)</span>
                  </div>
                  
                  <div className="flex items-center justify-between py-2 border-b border-white/10">
                    <span className="text-gray-400">Usage</span>
                    <span className="text-white">{selectedOffer.usedCount.toLocaleString()} / {selectedOffer.limit?.toLocaleString() || 'Unlimited'}</span>
                  </div>
                </div>

                <div className="bg-white/5 rounded-xl p-4 mb-6">
                  <h4 className="text-sm font-semibold text-white mb-2 flex items-center gap-1">
                    <FaInfoCircle className="text-purple-400" />
                    Terms & Conditions
                  </h4>
                  <p className="text-sm text-gray-400">{selectedOffer.terms}</p>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => window.location.href = '/events'}
                    className="flex-1 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium rounded-xl hover:shadow-lg hover:shadow-purple-500/30 transition-all"
                  >
                    Book Now
                  </button>
                  <button
                    onClick={() => toggleSave(selectedOffer.id)}
                    className="px-4 py-3 bg-white/10 hover:bg-white/20 rounded-xl text-white transition-all"
                  >
                    {savedOffers.includes(selectedOffer.id) ? (
                      <FaHeart className="text-pink-500" />
                    ) : (
                      <FaRegHeart />
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Partner Banks */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <FaCreditCard className="text-purple-400" />
          Partner Banks & Wallets
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
          {banks.filter(b => b.id !== 'all').map((bank, index) => (
            <motion.div
              key={bank.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-3 text-center cursor-pointer hover:border-purple-500/50 transition-all group"
              onClick={() => setSelectedBank(bank.id)}
            >
              <div className="w-10 h-10 mx-auto bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                <span className="text-white font-bold">{bank.icon}</span>
              </div>
              <div className="text-xs font-medium text-white">{bank.name}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CSS */}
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
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default Offers;