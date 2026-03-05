// components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaTicketAlt, FaFacebookF, FaTwitter, FaInstagram, 
  FaYoutube, FaLinkedinIn, FaHeart, FaEnvelope,
  FaPhone, FaMapMarkerAlt, FaCcVisa, FaCcMastercard,
  FaCcAmex, FaCcPaypal, FaApple, FaGooglePlay,
  FaArrowRight, FaMicrophone, FaLaptop, FaFutbol,
  FaTheaterMasks, FaMusic, FaPalette, FaEllipsisH
} from 'react-icons/fa';
import { MdFestival } from 'react-icons/md';
import { GiPartyPopper } from 'react-icons/gi';
import { BsBuilding, BsShieldCheck, BsTrophy, BsClockHistory } from 'react-icons/bs';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Event categories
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

  // Quick links
  const quickLinks = [
    { name: 'About Us', path: '/about' },
    { name: 'Careers', path: '/careers' },
    { name: 'Press', path: '/press' },
    { name: 'Blog', path: '/blog' },
    { name: 'Gift Cards', path: '/gift-cards' },
    { name: 'Affiliates', path: '/affiliates' }
  ];

  // Support links
  const supportLinks = [
    { name: 'Help Center', path: '/help' },
    { name: 'Contact Us', path: '/contact' },
    { name: 'FAQs', path: '/faqs' },
    { name: 'Privacy Policy', path: '/privacy' },
    { name: 'Terms of Service', path: '/terms' },
    { name: 'Cancellation', path: '/cancellation' }
  ];

  // Cities
  const cities = [
    'Mumbai', 'Delhi', 'Bangalore', 'Chennai', 
    'Kolkata', 'Pune', 'Hyderabad', 'Ahmedabad'
  ];

  return (
    <footer className="mt-10 relative bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 border-t border-white/10 overflow-hidden">
      
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-pink-600/5 rounded-full blur-3xl" />
        
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{ 
            backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12">
          
          {/* Brand Column - Left */}
          <div className="lg:col-span-4 space-y-6">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl blur-lg opacity-60 group-hover:opacity-100 transition-opacity" />
                <div className="relative w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-2xl">
                  <FaTicketAlt className="text-white text-xl" />
                </div>
              </div>
              <div>
                <span className="text-2xl font-bold text-white">
                  Event<span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Hub</span>
                </span>
                <p className="text-xs text-gray-400 mt-0.5">Experience the Extraordinary</p>
              </div>
            </Link>

            <p className="text-gray-400 text-sm leading-relaxed">
              India's premier event booking platform. Discover and book tickets for concerts, conferences, workshops, sports, theater, and more. Join millions of event enthusiasts who trust EventHub for unforgettable experiences.
            </p>

            {/* Trust Badges */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <BsShieldCheck className="text-purple-400 text-lg" />
                <span className="text-xs text-gray-300">100% Secure</span>
              </div>
              <div className="flex items-center space-x-2">
                <BsTrophy className="text-purple-400 text-lg" />
                <span className="text-xs text-gray-300">Trusted by 500K+</span>
              </div>
              <div className="flex items-center space-x-2">
                <BsClockHistory className="text-purple-400 text-lg" />
                <span className="text-xs text-gray-300">24/7 Support</span>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-white text-sm font-semibold mb-4">Follow Us</h3>
              <div className="flex items-center space-x-3">
                {[
                  { icon: <FaFacebookF />, href: 'https://facebook.com', label: 'Facebook', color: 'hover:bg-blue-600' },
                  { icon: <FaTwitter />, href: 'https://twitter.com', label: 'Twitter', color: 'hover:bg-blue-400' },
                  { icon: <FaInstagram />, href: 'https://instagram.com', label: 'Instagram', color: 'hover:bg-pink-600' },
                  { icon: <FaYoutube />, href: 'https://youtube.com', label: 'YouTube', color: 'hover:bg-red-600' },
                  { icon: <FaLinkedinIn />, href: 'https://linkedin.com', label: 'LinkedIn', color: 'hover:bg-blue-700' }
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-10 h-10 bg-white/5 hover:bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-lg group`}
                    aria-label={social.label}
                  >
                    <span className="text-sm group-hover:animate-pulse">{social.icon}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Event Categories - Center Left */}
          <div className="lg:col-span-2">
            <h3 className="text-white text-sm font-semibold mb-4 flex items-center">
              <span className="w-1 h-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-2" />
              EVENT CATEGORIES
            </h3>
            <ul className="space-y-2.5">
              {eventCategories.map((category, index) => (
                <li key={index}>
                  <Link 
                    to={category.path}
                    className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors group"
                  >
                    <span className={`w-6 h-6 bg-gradient-to-br ${category.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-md`}>
                      <span className="text-white text-xs">{category.icon}</span>
                    </span>
                    <span className="text-sm">{category.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links - Center Right */}
          <div className="lg:col-span-3 grid grid-cols-2 gap-6">
            <div>
              <h3 className="text-white text-sm font-semibold mb-4 flex items-center">
                <span className="w-1 h-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-2" />
                QUICK LINKS
              </h3>
              <ul className="space-y-2.5">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <Link 
                      to={link.path}
                      className="text-sm text-gray-400 hover:text-white transition-colors flex items-center group"
                    >
                      <span className="w-1 h-1 bg-purple-400 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-white text-sm font-semibold mb-4 flex items-center">
                <span className="w-1 h-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-2" />
                SUPPORT
              </h3>
              <ul className="space-y-2.5">
                {supportLinks.map((link, index) => (
                  <li key={index}>
                    <Link 
                      to={link.path}
                      className="text-sm text-gray-400 hover:text-white transition-colors flex items-center group"
                    >
                      <span className="w-1 h-1 bg-purple-400 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact & App - Right */}
          <div className="lg:col-span-3 space-y-6">
            {/* Contact Info */}
            <div>
              <h3 className="text-white text-sm font-semibold mb-4 flex items-center">
                <span className="w-1 h-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-2" />
                CONTACT US
              </h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-gray-400 hover:text-white transition-colors group">
                  <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center group-hover:bg-gradient-to-r from-purple-500 to-pink-500 transition-all">
                    <FaEnvelope className="text-sm" />
                  </div>
                  <span className="text-sm">support@eventhub.com</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-400 hover:text-white transition-colors group">
                  <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center group-hover:bg-gradient-to-r from-purple-500 to-pink-500 transition-all">
                    <FaPhone className="text-sm" />
                  </div>
                  <span className="text-sm">+91 1800-123-4567</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-400 hover:text-white transition-colors group">
                  <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center group-hover:bg-gradient-to-r from-purple-500 to-pink-500 transition-all">
                    <FaMapMarkerAlt className="text-sm" />
                  </div>
                  <span className="text-sm">Mumbai, India</span>
                </div>
              </div>
            </div>

            {/* Cities */}
            <div>
              <h3 className="text-white text-sm font-semibold mb-3">WE'RE IN</h3>
              <div className="flex flex-wrap gap-2">
                {cities.map((city, index) => (
                  <span 
                    key={index}
                    className="px-3 py-1.5 bg-white/5 hover:bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg text-xs text-gray-300 hover:text-white transition-all duration-300 cursor-pointer hover:scale-105"
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>

            {/* Download App */}
            <div>
              <h3 className="text-white text-sm font-semibold mb-3">DOWNLOAD APP</h3>
              <div className="flex items-center space-x-3">
                <a 
                  href="#" 
                  className="flex-1 flex items-center justify-between px-4 py-2.5 bg-white/5 hover:bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl transition-all duration-300 group"
                >
                  <div className="flex items-center space-x-2">
                    <FaApple className="text-white text-xl" />
                    <div>
                      <p className="text-[10px] text-gray-400 group-hover:text-white/80">Download on</p>
                      <p className="text-xs font-semibold text-white">App Store</p>
                    </div>
                  </div>
                  <FaArrowRight className="text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
                <a 
                  href="#" 
                  className="flex-1 flex items-center justify-between px-4 py-2.5 bg-white/5 hover:bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl transition-all duration-300 group"
                >
                  <div className="flex items-center space-x-2">
                    <FaGooglePlay className="text-white text-xl" />
                    <div>
                      <p className="text-[10px] text-gray-400 group-hover:text-white/80">Get it on</p>
                      <p className="text-xs font-semibold text-white">Google Play</p>
                    </div>
                  </div>
                  <FaArrowRight className="text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Methods & Partners */}
        <div className="py-6 border-t border-white/10 mb-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <span className="text-xs text-gray-400">Payment Partners:</span>
              <div className="flex items-center space-x-2">
                <div className="w-10 h-6 bg-white/5 rounded flex items-center justify-center">
                  <FaCcVisa className="text-blue-400 text-lg" />
                </div>
                <div className="w-10 h-6 bg-white/5 rounded flex items-center justify-center">
                  <FaCcMastercard className="text-orange-400 text-lg" />
                </div>
                <div className="w-10 h-6 bg-white/5 rounded flex items-center justify-center">
                  <FaCcAmex className="text-blue-500 text-lg" />
                </div>
                <div className="w-10 h-6 bg-white/5 rounded flex items-center justify-center">
                  <FaCcPaypal className="text-blue-400 text-lg" />
                </div>
                <div className="w-10 h-6 bg-white/5 rounded flex items-center justify-center text-xs text-white">
                  UPI
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-xs text-gray-400">Partners:</span>
              <div className="flex items-center space-x-3">
                <span className="text-sm text-gray-300">BookMyShow</span>
                <span className="text-sm text-gray-300">PayTM</span>
                <span className="text-sm text-gray-300">Amazon Pay</span>
                <span className="text-sm text-gray-300">Google Pay</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-white/10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-2">
              <p className="text-xs text-gray-400">
                © {currentYear} EventHub. All rights reserved.
              </p>
              <span className="text-gray-600">|</span>
              <p className="text-xs text-gray-400 flex items-center">
                Made with <FaHeart className="text-red-400 mx-1 text-xs" /> in India
              </p>
            </div>
            
            <div className="flex items-center space-x-6">
              <Link to="/privacy" className="text-xs text-gray-400 hover:text-white transition-colors">
                Privacy
              </Link>
              <Link to="/terms" className="text-xs text-gray-400 hover:text-white transition-colors">
                Terms
              </Link>
              <Link to="/sitemap" className="text-xs text-gray-400 hover:text-white transition-colors">
                Sitemap
              </Link>
              <Link to="/cookies" className="text-xs text-gray-400 hover:text-white transition-colors">
                Cookies
              </Link>
            </div>

            {/* Newsletter */}
            <div className="flex items-center">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Subscribe to newsletter"
                  className="w-48 lg:w-56 px-4 py-2 bg-white/5 border border-white/10 rounded-l-xl text-white text-xs placeholder-gray-500 focus:outline-none focus:border-purple-500"
                />
                <button className="absolute right-0 top-0 h-full px-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-medium rounded-r-xl hover:opacity-90 transition-opacity">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="mt-8 pt-6 border-t border-white/10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-white">500K+</div>
              <div className="text-xs text-gray-400 mt-1">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">10K+</div>
              <div className="text-xs text-gray-400 mt-1">Events Hosted</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">100+</div>
              <div className="text-xs text-gray-400 mt-1">Cities</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">4.8★</div>
              <div className="text-xs text-gray-400 mt-1">App Rating</div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500" />
    </footer>
  );
};

export default Footer;