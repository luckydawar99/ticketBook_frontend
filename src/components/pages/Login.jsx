import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    FaEnvelope, FaLock, FaEye, FaEyeSlash,
    FaGoogle, FaFacebook, FaApple, FaTicketAlt,
    FaArrowRight, FaCheck, FaMicrophone, FaUsers,
    FaLaptop, FaFutbol, FaTheaterMasks, FaMusic,
    FaPalette, FaEllipsisH
} from 'react-icons/fa';
import Swal from 'sweetalert2';

import { MdPhoneIphone, MdQrCodeScanner } from 'react-icons/md';
import { HiOutlineTicket } from 'react-icons/hi';
import { BsShieldCheck, BsStars, BsBuilding } from 'react-icons/bs';
import { GiPartyPopper } from 'react-icons/gi';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [activeTab, setActiveTab] = useState('email');
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        phone: ''
    });

    let api = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/';


    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

const handleSubmit = async (e) => {
  e.preventDefault();

  const data = {
    login: activeTab === 'email' ? formData.email : formData.phone,
    password: formData.password
  };

  try {
    const response = await axios.post(`${api}auth/login`, data);

    // ✅ Success message
    Swal.fire({
      icon: 'success',
      title: 'Success!',
      text: response.data.message || 'Login successful',
      timer: 2000,
      showConfirmButton: false
    });

    if (response.data.data?.token) {
      localStorage.setItem('token', response.data.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.data.user));
      
      setTimeout(() => {
        window.location.href = '/';
      }, 2000);
    }

  } catch (error) {
    // ❌ Error message
    Swal.fire({
      icon: 'error',
      title: 'Error!',
      text: error.response?.data?.message || 'Invalid email or password',
      confirmButtonText: 'OK'
    });
  }
};


    // Event categories
    const eventCategories = [
        { icon: <FaMicrophone />, name: 'Concert', color: 'from-purple-500 to-pink-500' },
        { icon: <BsBuilding />, name: 'Conference', color: 'from-blue-500 to-cyan-500' },
        { icon: <FaLaptop />, name: 'Workshop', color: 'from-green-500 to-emerald-500' },
        { icon: <FaFutbol />, name: 'Sports', color: 'from-orange-500 to-red-500' },
        { icon: <FaTheaterMasks />, name: 'Theater', color: 'from-yellow-500 to-amber-500' },
        { icon: <GiPartyPopper />, name: 'Festival', color: 'from-pink-500 to-rose-500' },
        { icon: <FaPalette />, name: 'Exhibition', color: 'from-indigo-500 to-purple-500' },
        { icon: <FaEllipsisH />, name: 'Other', color: 'from-gray-500 to-slate-500' }
    ];

    // Simple animations - REDUCED COMPLEXITY
    const fadeUp = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div className="mt-15 min-h-screen w-full bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">

            {/* SIMPLIFIED Background - Removed heavy blur and animations */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Static gradients - NO ANIMATION */}
                <div className="absolute top-20 -left-20 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[100px]" />
                <div className="absolute bottom-20 -right-20 w-[600px] h-[600px] bg-pink-600/10 rounded-full blur-[100px]" />

                {/* Simple grid - NO SVG PATTERN */}
                <div className="absolute inset-0 opacity-20"
                    style={{
                        backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
                        backgroundSize: '40px 40px'
                    }}
                />

                {/* Only 1 floating element instead of 2 */}
                <div className="absolute top-40 right-[15%] text-white/[0.02]">
                    <HiOutlineTicket size={150} />
                </div>
            </div>

            {/* Main Container */}
            <div className="m-10 relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen flex items-center justify-between">

                {/* Left Side - SIMPLIFIED, NO MOTION ON CHILDREN */}
                <div className="hidden lg:flex flex-col w-1/2 pr-16">
                    {/* Logo - Simple */}
                    <div className="flex items-center space-x-4 mb-10">
                        <div className="relative">
                            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-2xl">
                                <FaTicketAlt className="text-white text-3xl" />
                            </div>
                        </div>
                        <div>
                            <span className="text-4xl font-bold text-white tracking-tight">
                                Event<span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Hub</span>
                            </span>
                            <div className="flex items-center space-x-2 mt-1">
                                <BsStars className="text-purple-400 text-sm" />
                                <span className="text-xs font-medium text-gray-400 tracking-wider">ALL EVENTS. ONE PLATFORM.</span>
                            </div>
                        </div>
                    </div>

                    {/* Hero Text - Static */}
                    <div className="mb-8">
                        <h1 className="text-5xl font-bold text-white mb-6 leading-tight">
                            Your Gateway to
                            <br />
                            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
                                Unforgettable Events
                            </span>
                        </h1>

                        <p className="text-gray-300 text-lg leading-relaxed max-w-lg">
                            Join <span className="text-white font-semibold">500K+</span> event enthusiasts.
                            Book tickets for concerts, conferences, workshops, sports, theater, and more.
                        </p>
                    </div>

                    {/* Event Categories Grid - NO HOVER ANIMATIONS */}
                    <div className="mb-10">
                        <p className="text-white text-sm font-semibold mb-4 flex items-center">
                            <span className="w-1.5 h-1.5 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mr-2" />
                            EXPLORE 8+ EVENT CATEGORIES
                        </p>
                        <div className="grid grid-cols-4 gap-2">
                            {eventCategories.map((category, index) => (
                                <div
                                    key={index}
                                    className={`bg-gradient-to-br ${category.color} p-[1px] rounded-xl`}
                                >
                                    <div className="bg-slate-900 rounded-xl p-2.5 flex flex-col items-center justify-center">
                                        <div className="text-xl mb-1 text-white">
                                            {category.icon}
                                        </div>
                                        <span className="text-white text-[10px] font-medium text-center">
                                            {category.name}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Feature List - Static */}
                    <div className="space-y-2 mb-8">
                        {[
                            '🎟️ 10,000+ Events Across India',
                            '⚡ Real-Time Seat & Slot Booking',
                            '🏆 Earn EventCoins on Every Purchase',
                            '💎 Early Bird & Member-Only Discounts',
                            '📱 Digital Tickets & QR Check-in'
                        ].map((feature, index) => (
                            <div key={index} className="flex items-center space-x-3 text-gray-200">
                                <div className="w-5 h-5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                                    <FaCheck className="text-white text-xs" />
                                </div>
                                <span className="text-sm">{feature}</span>
                            </div>
                        ))}
                    </div>

                    {/* Trust Badges */}
                    <div className="flex items-center space-x-6 pt-4 border-t border-white/10">
                        <div className="flex items-center space-x-2">
                            <BsShieldCheck className="text-purple-400" />
                            <span className="text-sm text-gray-300">100% Secure</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <span className="text-sm text-gray-300">Instant Confirmation</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <span className="text-sm text-gray-300">Free Cancellation*</span>
                        </div>
                    </div>

                    {/* Live Event Counter - Static */}
                    <div className="mt-8 flex items-center space-x-4 bg-white/5 rounded-2xl p-4 border border-white/10">
                        <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                            <span className="text-green-400 text-xl">🎪</span>
                        </div>
                        <div>
                            <p className="text-white text-sm font-semibold">2,347 Live Events Today</p>
                            <p className="text-gray-400 text-xs">Concerts, Workshops, Sports & More</p>
                        </div>
                    </div>
                </div>

                {/* Right Side - Login Form - SIMPLIFIED */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="w-full lg:w-[440px] mx-auto"
                >
                    <div className="relative">
                        {/* Main Form Card - NO DECORATIVE BLURS */}
                        <div className="relative bg-white/10 backdrop-blur-md rounded-3xl p-6 shadow-xl border border-white/10">

                            {/* Form Header - SIMPLE */}
                            <div className="text-center mb-6">
                                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg">
                                    <FaTicketAlt className="text-white text-2xl" />
                                </div>

                                <h2 className="text-2xl font-bold text-white mb-1">
                                    Welcome Back!
                                </h2>
                                <p className="text-gray-400 text-xs">
                                    Sign in to book your next experience
                                </p>
                            </div>

                            {/* Tab Switcher - SIMPLE */}
                            <div className="bg-white/10 p-1 rounded-xl mb-5">
                                <div className="grid grid-cols-2 gap-1">
                                    <button
                                        onClick={() => setActiveTab('email')}
                                        className={`py-3 px-4 rounded-xl font-medium text-xs transition-all ${activeTab === 'email'
                                            ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow'
                                            : 'text-gray-400'
                                            }`}
                                    >
                                        <span className="flex items-center justify-center space-x-2">
                                            <FaEnvelope />
                                            <span>Email</span>
                                        </span>
                                    </button>
                                    <button
                                        onClick={() => setActiveTab('phone')}
                                        className={`py-3 px-4 rounded-xl font-medium text-xs transition-all ${activeTab === 'phone'
                                            ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow'
                                            : 'text-gray-400'
                                            }`}
                                    >
                                        <span className="flex items-center justify-center space-x-2">
                                            <MdPhoneIphone />
                                            <span>Phone</span>
                                        </span>
                                    </button>
                                </div>
                            </div>

                            {/* Login Form */}
                            <form onSubmit={handleSubmit} className="space-y-4">
                                {/* Input Fields */}
                                {activeTab === 'email' ? (
                                    <div>
                                        <label className="block text-gray-400 text-xs mb-1 ml-1">
                                            EMAIL
                                        </label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center">
                                                <FaEnvelope className="text-gray-500 text-sm" />
                                            </div>
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                className="w-full pl-9 pr-3 py-3 bg-white/10 border border-white/10 rounded-xl text-white text-sm placeholder-gray-600 focus:outline-none focus:border-purple-500"
                                                placeholder="Enter your email"
                                                required
                                            />
                                        </div>
                                    </div>
                                ) : (
                                    <div>
                                        <label className="block text-gray-400 text-xs mb-1 ml-1">
                                            PHONE
                                        </label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center">
                                                <MdPhoneIphone className="text-gray-500 text-sm" />
                                            </div>
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                className="w-full pl-9 pr-3 py-3 bg-white/10 border border-white/10 rounded-xl text-white text-sm placeholder-gray-600 focus:outline-none focus:border-purple-500"
                                                placeholder="Enter your phone"
                                                required
                                            />
                                        </div>
                                    </div>
                                )}

                                <div>
                                    <label className="block text-gray-400 text-xs mb-1 ml-1">
                                        PASSWORD
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center">
                                            <FaLock className="text-gray-500 text-sm" />
                                        </div>
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            name="password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            className="w-full pl-9 pr-9 py-3 bg-white/10 border border-white/10 rounded-xl text-white text-sm placeholder-gray-600 focus:outline-none focus:border-purple-500"
                                            placeholder="Enter your password"
                                            required
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                        >
                                            {showPassword ? (
                                                <FaEyeSlash className="text-gray-500 text-sm" />
                                            ) : (
                                                <FaEye className="text-gray-500 text-sm" />
                                            )}
                                        </button>
                                    </div>
                                </div>

                                {/* Remember & Forgot - SIMPLE */}
                                <div className="flex items-center justify-between py-1">
                                    <label className="flex items-center space-x-2">
                                        <input
                                            type="checkbox"
                                            checked={rememberMe}
                                            onChange={(e) => setRememberMe(e.target.checked)}
                                            className="w-3.5 h-3.5 bg-white/10 border border-white/20 rounded"
                                        />
                                        <span className="text-xs text-gray-400">Remember</span>
                                    </label>
                                    <button type="button" className="text-xs text-purple-400">
                                        Forgot?
                                    </button>
                                </div>

                                {/* Submit Button - SIMPLE */}
                                <button
                                    type="submit"
                                    className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium rounded-xl shadow-lg hover:opacity-90 transition-opacity"
                                >
                                    <span className="flex items-center justify-center space-x-2">
                                        <span>Sign In</span>
                                        <FaArrowRight className="text-xs" />
                                    </span>
                                </button>

                                {/* Social Login - SIMPLE */}
                                <div className="relative my-4">
                                    <div className="absolute inset-0 flex items-center">
                                        <div className="w-full border-t border-white/10"></div>
                                    </div>
                                    <div className="relative flex justify-center text-xs">
                                        <span className="px-3 bg-transparent text-gray-500">
                                            OR
                                        </span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-3 gap-2">
                                    {[
                                        { icon: <FaGoogle />, label: 'Google' },
                                        { icon: <FaFacebook />, label: 'Facebook' },
                                        { icon: <FaApple />, label: 'Apple' }
                                    ].map((item, i) => (
                                        <button
                                            key={i}
                                            type="button"
                                            className="flex items-center justify-center py-2.5 bg-white/10 hover:bg-white/20 rounded-xl text-white transition-colors"
                                        >
                                            <span className="text-sm">{item.icon}</span>
                                        </button>
                                    ))}
                                </div>

                                {/* Sign Up Link */}
                                <p className="text-center text-gray-400 text-xs mt-4">
                                    New to EventHub?{' '}
                                    <Link to="/signup" className="text-purple-400 font-medium">
                                        Create account
                                    </Link>
                                </p>
                            </form>
                        </div>

                        {/* QR Banner - SIMPLE */}
                        <div className="mt-4 p-3 bg-white/5 rounded-xl border border-white/10 flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                                    <MdQrCodeScanner className="text-white text-lg" />
                                </div>
                                <div>
                                    <p className="text-white text-xs font-semibold">QR Check-in</p>
                                    <p className="text-gray-400 text-[10px]">Instant access</p>
                                </div>
                            </div>
                            <div className="px-2 py-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg text-[10px] text-white">
                                NEW
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Simple Bottom Line */}
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500" />
        </div>
    );
};

export default Login;