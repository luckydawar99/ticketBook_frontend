// components/Header.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  FaTicketAlt, FaSearch, FaUser, FaHeart, 
  FaBell, FaCaretDown, FaSignOutAlt, FaCog,
  FaHistory, FaStar, FaBars, FaTimes,
  FaMicrophone, FaLaptop, FaFutbol, 
  FaTheaterMasks, FaMusic, FaPalette, FaEllipsisH
} from 'react-icons/fa';
import { MdFestival } from 'react-icons/md';
import { GiPartyPopper } from 'react-icons/gi';
import { BsBuilding } from 'react-icons/bs';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isEventsDropdownOpen, setIsEventsDropdownOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  
  const navigate = useNavigate();
  const location = useLocation();

  // Check if user is logged in
  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      setIsLoggedIn(true);
      setUser(JSON.parse(userData));
    }
  }, []);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsProfileMenuOpen(false);
    setIsEventsDropdownOpen(false);
    setIsSearchOpen(false);
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('rememberMe');
    setIsLoggedIn(false);
    setUser(null);
    navigate('/');
  };

  // Event categories for dropdown
  const eventCategories = [
    { name: 'Concert', icon: <FaMicrophone />, path: '/events/concert', color: 'from-purple-500 to-pink-500' },
    { name: 'Conference', icon: <BsBuilding />, path: '/events/conference', color: 'from-blue-500 to-cyan-500' },
    { name: 'Workshop', icon: <FaLaptop />, path: '/events/workshop', color: 'from-green-500 to-emerald-500' },
    { name: 'Sports', icon: <FaFutbol />, path: '/events/sports', color: 'from-orange-500 to-red-500' },
    { name: 'Theater', icon: <FaTheaterMasks />, path: '/events/theater', color: 'from-yellow-500 to-amber-500' },
    { name: 'Festival', icon: <GiPartyPopper />, path: '/events/festival', color: 'from-pink-500 to-rose-500' },
    { name: 'Exhibition', icon: <FaPalette />, path: '/events/exhibition', color: 'from-indigo-500 to-purple-500' },
    { name: 'Other', icon: <FaEllipsisH />, path: '/events/other', color: 'from-gray-500 to-slate-500' }
  ];

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-slate-900/95 backdrop-blur-md shadow-lg border-b border-white/10' 
            : 'bg-slate-900/80 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 z-50">
              <div className="relative">
                <div className="w-8 h-8 lg:w-10 lg:h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center shadow-lg">
                  <FaTicketAlt className="text-white text-sm lg:text-lg" />
                </div>
              </div>
              <span className="text-lg lg:text-xl font-bold text-white">
                Event<span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Hub</span>
              </span>
            </Link>

            {/* Desktop Navigation - Centered */}
            <nav className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 items-center space-x-2 bg-white/5 backdrop-blur-sm rounded-2xl p-1 border border-white/10">
              <Link 
                to="/" 
                className={`px-4 py-2 text-sm font-medium rounded-xl transition-all ${
                  location.pathname === '/' 
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg' 
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                Home
              </Link>

              {/* Events Dropdown - Fixed Hover Issue */}
              <div 
                className="relative"
                onMouseEnter={() => setIsEventsDropdownOpen(true)}
                onMouseLeave={() => setIsEventsDropdownOpen(false)}
              >
                <button 
                  className={`px-4 py-2 text-sm font-medium rounded-xl transition-all flex items-center space-x-1 ${
                    isEventsDropdownOpen || location.pathname.includes('/events')
                      ? 'bg-white/10 text-white'
                      : 'text-gray-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <span>Events</span>
                  <FaCaretDown className={`text-xs transition-transform duration-300 ${isEventsDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {/* Mega Menu - Fixed Visibility */}
                {isEventsDropdownOpen && (
                  <div className="absolute top-full left-0 mt-2 w-[640px] bg-slate-900 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/10 p-6">
                    <div className="grid grid-cols-4 gap-4">
                      {eventCategories.map((category, index) => (
                        <Link
                          key={index}
                          to={category.path}
                          className="group flex flex-col items-center text-center p-3 rounded-xl hover:bg-white/5 transition-all"
                          onClick={() => setIsEventsDropdownOpen(false)}
                        >
                          <div className={`w-12 h-12 bg-gradient-to-br ${category.color} rounded-xl flex items-center justify-center mb-2 group-hover:scale-110 transition-transform shadow-lg`}>
                            <span className="text-white text-xl">{category.icon}</span>
                          </div>
                          <span className="text-white text-xs font-medium">{category.name}</span>
                        </Link>
                      ))}
                    </div>
                    
                    <div className="mt-4 pt-4 border-t border-white/10">
                      <Link 
                        to="/events/all" 
                        className="block text-center text-sm text-purple-400 hover:text-purple-300 font-medium transition-colors"
                        onClick={() => setIsEventsDropdownOpen(false)}
                      >
                        View All Events →
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <Link 
                to="/upcomingEvents" 
                className={`px-4 py-2 text-sm font-medium rounded-xl transition-all ${
                  location.pathname === '/upcomingEvents' 
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                Coming Soon
              </Link>
              
              <Link 
                to="/offer" 
                className={`px-4 py-2 text-sm font-medium rounded-xl transition-all ${
                  location.pathname === '/offer' 
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                offer
              </Link>
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-2 lg:space-x-3 z-50">
              
              {/* Search Button */}
              <button 
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="w-9 h-9 lg:w-10 lg:h-10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 rounded-xl transition-all"
              >
                <FaSearch className="text-sm lg:text-base" />
              </button>

              {/* Wishlist - Only when logged in */}
              {isLoggedIn && (
                <Link 
                  to="/wishlist" 
                  className="relative w-9 h-9 lg:w-10 lg:h-10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 rounded-xl transition-all"
                >
                  <FaHeart className="text-sm lg:text-base" />
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-[10px] flex items-center justify-center text-white shadow-lg">
                    3
                  </span>
                </Link>
              )}

              {/* Notifications - Only when logged in */}
              {isLoggedIn && (
                <button className="relative w-9 h-9 lg:w-10 lg:h-10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 rounded-xl transition-all">
                  <FaBell className="text-sm lg:text-base" />
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] flex items-center justify-center text-white shadow-lg">
                    2
                  </span>
                </button>
              )}

              {/* Auth Buttons or Profile */}
              {isLoggedIn ? (
                <div className="relative">
                  <button 
                    onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                    className="flex items-center space-x-2 pl-2 pr-3 py-1.5 lg:pl-3 lg:pr-4 lg:py-2 bg-white/10 hover:bg-white/20 rounded-xl transition-all border border-white/10"
                  >
                    <div className="w-7 h-7 lg:w-8 lg:h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-white text-xs lg:text-sm font-medium">
                        {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                      </span>
                    </div>
                    <span className="hidden lg:block text-sm font-medium text-white">
                      {user?.name?.split(' ')[0] || 'User'}
                    </span>
                    <FaCaretDown className={`text-gray-400 text-xs transition-transform duration-300 ${isProfileMenuOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {/* Profile Dropdown - Fixed */}
                  {isProfileMenuOpen && (
                    <>
                      <div 
                        className="fixed inset-0 z-40"
                        onClick={() => setIsProfileMenuOpen(false)}
                      />
                      <div className="absolute top-full right-0 mt-2 w-64 bg-slate-900 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/10 py-2 z-50">
                        <div className="px-4 py-3 border-b border-white/10">
                          <p className="text-sm font-semibold text-white">{user?.name}</p>
                          <p className="text-xs text-gray-400 mt-0.5">{user?.email}</p>
                        </div>
                        
                        <div className="py-1">
                          <Link 
                            to="/profile" 
                            className="flex items-center space-x-3 px-4 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-white/10 transition-all"
                            onClick={() => setIsProfileMenuOpen(false)}
                          >
                            <FaUser className="text-xs w-4" />
                            <span>My Profile</span>
                          </Link>
                          
                          <Link 
                            to="/bookings" 
                            className="flex items-center space-x-3 px-4 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-white/10 transition-all"
                            onClick={() => setIsProfileMenuOpen(false)}
                          >
                            <FaHistory className="text-xs w-4" />
                            <span>My Bookings</span>
                          </Link>
                          
                          <Link 
                            to="/wishlist" 
                            className="flex items-center space-x-3 px-4 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-white/10 transition-all"
                            onClick={() => setIsProfileMenuOpen(false)}
                          >
                            <FaHeart className="text-xs w-4" />
                            <span>Wishlist</span>
                          </Link>
                          
                          <Link 
                            to="/reviews" 
                            className="flex items-center space-x-3 px-4 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-white/10 transition-all"
                            onClick={() => setIsProfileMenuOpen(false)}
                          >
                            <FaStar className="text-xs w-4" />
                            <span>My Reviews</span>
                          </Link>
                          
                          <Link 
                            to="/settings" 
                            className="flex items-center space-x-3 px-4 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-white/10 transition-all"
                            onClick={() => setIsProfileMenuOpen(false)}
                          >
                            <FaCog className="text-xs w-4" />
                            <span>Settings</span>
                          </Link>
                        </div>
                        
                        <div className="border-t border-white/10 mt-1 pt-1">
                          <button 
                            onClick={handleLogout}
                            className="flex items-center space-x-3 px-4 py-2.5 text-sm text-red-400 hover:text-red-300 hover:bg-white/10 transition-all w-full text-left"
                          >
                            <FaSignOutAlt className="text-xs w-4" />
                            <span>Sign Out</span>
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <Link 
                    to="/login" 
                    className="hidden lg:block px-4 py-2 text-sm font-medium text-white hover:bg-white/10 rounded-xl transition-all"
                  >
                    Sign In
                  </Link>
                  <Link 
                    to="/signup" 
                    className="px-4 py-2 text-sm font-medium bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:shadow-lg hover:shadow-purple-500/30 transition-all shadow-md"
                  >
                    Sign Up
                  </Link>
                </div>
              )}

              {/* Mobile Menu Button */}
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden w-9 h-9 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 rounded-xl transition-all"
              >
                {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
              </button>
            </div>
          </div>
        </div>

        {/* Search Bar - Fixed */}
        {isSearchOpen && (
          <div className="border-t border-white/10 bg-slate-900/95 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center">
                  <FaSearch className="text-gray-400" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for events, venues, artists..."
                  className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all"
                  autoFocus
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-white"
                  >
                    <FaTimes />
                  </button>
                )}
              </div>
              
              {/* Search Suggestions */}
              <div className="mt-4 flex items-center space-x-2 overflow-x-auto pb-1">
                <span className="text-xs text-gray-500 font-medium">Popular:</span>
                <button className="px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-full text-xs text-gray-300 transition-all whitespace-nowrap">
                  Coldplay Concert
                </button>
                <button className="px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-full text-xs text-gray-300 transition-all whitespace-nowrap">
                  IPL 2026
                </button>
                <button className="px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-full text-xs text-gray-300 transition-all whitespace-nowrap">
                  Tech Summit
                </button>
                <button className="px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-full text-xs text-gray-300 transition-all whitespace-nowrap">
                  Comedy Show
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Menu - Fixed */}
      {isMobileMenuOpen && (
        <>
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="fixed top-16 right-0 bottom-0 w-72 bg-slate-900 backdrop-blur-xl border-l border-white/10 z-50 lg:hidden overflow-y-auto shadow-2xl">
            <div className="p-5">
              {/* User Info - Mobile */}
              {isLoggedIn && (
                <div className="mb-6 p-4 bg-white/10 rounded-2xl border border-white/10">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-white text-lg font-medium">
                        {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{user?.name}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{user?.email}</p>
                    </div>
                  </div>
                </div>
              )}

              <nav className="space-y-1">
                <Link 
                  to="/" 
                  className={`flex items-center space-x-3 px-4 py-3 text-sm font-medium rounded-xl transition-all ${
                    location.pathname === '/' 
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg' 
                      : 'text-gray-300 hover:text-white hover:bg-white/10'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span>🏠</span>
                  <span>Home</span>
                </Link>
                
                {/* Mobile Events Categories */}
                <div className="pt-2">
                  <p className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Event Categories
                  </p>
                  <div className="space-y-1">
                    {eventCategories.map((category, index) => (
                      <Link
                        key={index}
                        to={category.path}
                        className="flex items-center space-x-3 px-4 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-white/10 rounded-xl transition-all"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <span className={`w-7 h-7 bg-gradient-to-br ${category.color} rounded-lg flex items-center justify-center shadow-md`}>
                          <span className="text-white text-xs">{category.icon}</span>
                        </span>
                        <span>{category.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>

                <Link 
                  to="/upcomingEvents" 
                  className={`flex items-center space-x-3 px-4 py-3 text-sm font-medium rounded-xl transition-all ${
                    location.pathname === '/upcomingEvents' 
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg' 
                      : 'text-gray-300 hover:text-white hover:bg-white/10'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span>⏳</span>
                  <span>Coming Soon</span>
                </Link>
                
                <Link 
                  to="/offer" 
                  className={`flex items-center space-x-3 px-4 py-3 text-sm font-medium rounded-xl transition-all ${
                    location.pathname === '/offer' 
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg' 
                      : 'text-gray-300 hover:text-white hover:bg-white/10'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span>🎁</span>
                  <span>offer</span>
                </Link>

                {!isLoggedIn ? (
                  <div className="pt-6 space-y-3">
                    <Link 
                      to="/login" 
                      className="block px-4 py-3 text-sm text-center text-white bg-white/10 hover:bg-white/20 rounded-xl transition-all border border-white/10"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Sign In
                    </Link>
                    <Link 
                      to="/signup" 
                      className="block px-4 py-3 text-sm text-center bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:shadow-lg hover:shadow-purple-500/30 transition-all"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Create Account
                    </Link>
                  </div>
                ) : (
                  <div className="pt-6 space-y-1 border-t border-white/10">
                    <button 
                      onClick={() => {
                        handleLogout();
                        setIsMobileMenuOpen(false);
                      }}
                      className="flex items-center space-x-3 px-4 py-3 text-sm text-red-400 hover:text-red-300 hover:bg-white/10 rounded-xl transition-all w-full"
                    >
                      <FaSignOutAlt className="text-sm" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </nav>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Header;