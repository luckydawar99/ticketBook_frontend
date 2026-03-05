// pages/admin/Banner.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaPlus, FaEdit, FaTrash, FaEye, FaEyeSlash,
  FaCalendarAlt, FaLink, FaImage, FaSort,
  FaSearch, FaFilter, FaTimes, FaCheck,
  FaArrowUp, FaArrowDown, FaClock, FaTag,
  FaDesktop, FaMobileAlt, FaTabletAlt,
  FaChevronLeft, FaChevronRight, FaDownload,
  FaCopy, FaShare, FaBell, FaCog,
  FaPhotoVideo, FaRegClock, FaRegCalendarAlt,
  FaRegEye, FaRegEyeSlash, FaRegSave,FaMousePointer,FaChartLine,
  FaTicketAlt 
} from 'react-icons/fa';
import { 
  MdDashboard, MdEvent, MdSchedule, 
  MdLocationOn, MdPeople, MdTrendingUp,
  MdRefresh, MdMoreVert, MdVisibility,
  MdVisibilityOff, MdEdit, MdDelete,
  MdAddCircle, MdCheckCircle, MdWarning,
  MdInfo, MdClose, MdUpload, MdImage
} from 'react-icons/md';
import { Link } from 'react-router-dom';

const Banner = () => {
  // State Management
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBanners, setSelectedBanners] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [selectedBanner, setSelectedBanner] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState({ key: 'createdAt', direction: 'desc' });
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPosition, setFilterPosition] = useState('all');
  const [bulkAction, setBulkAction] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // grid or list
  
  // Form State
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image: null,
    imagePreview: '',
    link: '',
    linkText: 'Learn More',
    position: 'homepage',
    placement: 'hero',
    startDate: '',
    endDate: '',
    status: 'active',
    priority: 1,
    targetAudience: 'all',
    deviceTypes: ['desktop', 'mobile', 'tablet'],
    backgroundColor: '#6B46C1',
    textColor: '#FFFFFF',
    buttonColor: '#ED64A6',
    buttonTextColor: '#FFFFFF',
    impressions: 0,
    clicks: 0,
    ctr: 0
  });

  // Mock Data - Replace with API calls
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const mockBanners = [
        {
          id: 1,
          title: 'Coldplay Concert 2026',
          description: 'Music of the Spheres World Tour',
          image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=800',
          link: '/events/coldplay-concert',
          linkText: 'Book Now',
          position: 'homepage',
          placement: 'hero',
          startDate: '2026-03-15',
          endDate: '2026-04-15',
          status: 'active',
          priority: 1,
          targetAudience: 'all',
          deviceTypes: ['desktop', 'mobile', 'tablet'],
          backgroundColor: '#6B46C1',
          textColor: '#FFFFFF',
          buttonColor: '#ED64A6',
          buttonTextColor: '#FFFFFF',
          impressions: 125000,
          clicks: 8500,
          ctr: 6.8,
          createdAt: '2026-02-15',
          updatedAt: '2026-02-15'
        },
        {
          id: 2,
          title: 'IPL 2026 - Opening Ceremony',
          description: 'Witness the biggest cricket extravaganza',
          image: 'https://images.unsplash.com/photo-1540748013346-97a9c0e3b47c?w=800',
          link: '/events/ipl-2026',
          linkText: 'Get Tickets',
          position: 'homepage',
          placement: 'featured',
          startDate: '2026-03-20',
          endDate: '2026-05-20',
          status: 'active',
          priority: 2,
          targetAudience: 'sports_fans',
          deviceTypes: ['desktop', 'mobile'],
          backgroundColor: '#DD6B20',
          textColor: '#FFFFFF',
          buttonColor: '#4299E1',
          buttonTextColor: '#FFFFFF',
          impressions: 98000,
          clicks: 6200,
          ctr: 6.3,
          createdAt: '2026-02-16',
          updatedAt: '2026-02-16'
        },
        {
          id: 3,
          title: 'Tech Summit 2026',
          description: 'Future of AI & Technology',
          image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
          link: '/events/tech-summit',
          linkText: 'Register',
          position: 'homepage',
          placement: 'sidebar',
          startDate: '2026-04-01',
          endDate: '2026-04-30',
          status: 'scheduled',
          priority: 3,
          targetAudience: 'professionals',
          deviceTypes: ['desktop', 'tablet'],
          backgroundColor: '#2C5282',
          textColor: '#FFFFFF',
          buttonColor: '#48BB78',
          buttonTextColor: '#FFFFFF',
          impressions: 45000,
          clicks: 2800,
          ctr: 6.2,
          createdAt: '2026-02-17',
          updatedAt: '2026-02-17'
        },
        {
          id: 4,
          title: 'Comedy Night with Kapil',
          description: 'Laughter Unlimited',
          image: 'https://images.unsplash.com/photo-1527224857830-43a7acc85260?w=800',
          link: '/events/comedy-night',
          linkText: 'Book Seats',
          position: 'events',
          placement: 'hero',
          startDate: '2026-03-10',
          endDate: '2026-03-20',
          status: 'active',
          priority: 1,
          targetAudience: 'all',
          deviceTypes: ['desktop', 'mobile', 'tablet'],
          backgroundColor: '#B83280',
          textColor: '#FFFFFF',
          buttonColor: '#FBBF24',
          buttonTextColor: '#1A202C',
          impressions: 67000,
          clicks: 4100,
          ctr: 6.1,
          createdAt: '2026-02-18',
          updatedAt: '2026-02-18'
        },
        {
          id: 5,
          title: 'Food & Wine Festival',
          description: 'Culinary delights from around the world',
          image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800',
          link: '/events/food-festival',
          linkText: 'Explore',
          position: 'homepage',
          placement: 'bottom',
          startDate: '2026-05-01',
          endDate: '2026-05-10',
          status: 'draft',
          priority: 4,
          targetAudience: 'foodies',
          deviceTypes: ['desktop', 'mobile'],
          backgroundColor: '#C05621',
          textColor: '#FFFFFF',
          buttonColor: '#9F7AEA',
          buttonTextColor: '#FFFFFF',
          impressions: 0,
          clicks: 0,
          ctr: 0,
          createdAt: '2026-02-19',
          updatedAt: '2026-02-19'
        },
        {
          id: 6,
          title: 'Summer Music Festival',
          description: '3 days of non-stop music',
          image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800',
          link: '/events/summer-fest',
          linkText: 'Get Passes',
          position: 'homepage',
          placement: 'hero',
          startDate: '2026-06-15',
          endDate: '2026-06-18',
          status: 'scheduled',
          priority: 1,
          targetAudience: 'music_lovers',
          deviceTypes: ['desktop', 'mobile', 'tablet'],
          backgroundColor: '#97266D',
          textColor: '#FFFFFF',
          buttonColor: '#F687B3',
          buttonTextColor: '#FFFFFF',
          impressions: 23000,
          clicks: 1500,
          ctr: 6.5,
          createdAt: '2026-02-20',
          updatedAt: '2026-02-20'
        }
      ];
      setBanners(mockBanners);
      setLoading(false);
    }, 1000);
  }, []);

  // Filter and Sort Banners
  const filteredBanners = banners
    .filter(banner => {
      // Search filter
      const matchesSearch = banner.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          banner.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      // Status filter
      const matchesStatus = filterStatus === 'all' || banner.status === filterStatus;
      
      // Position filter
      const matchesPosition = filterPosition === 'all' || banner.position === filterPosition;
      
      return matchesSearch && matchesStatus && matchesPosition;
    })
    .sort((a, b) => {
      if (sortConfig.key) {
        const aVal = a[sortConfig.key];
        const bVal = b[sortConfig.key];
        
        if (sortConfig.direction === 'asc') {
          return aVal > bVal ? 1 : -1;
        } else {
          return aVal < bVal ? 1 : -1;
        }
      }
      return 0;
    });

  // Pagination
  const itemsPerPage = 9;
  const totalPages = Math.ceil(filteredBanners.length / itemsPerPage);
  const paginatedBanners = filteredBanners.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Handle Sort
  const handleSort = (key) => {
    setSortConfig({
      key,
      direction: sortConfig.key === key && sortConfig.direction === 'asc' ? 'desc' : 'asc'
    });
  };

  // Handle Select All
  const handleSelectAll = () => {
    if (selectedBanners.length === paginatedBanners.length) {
      setSelectedBanners([]);
    } else {
      setSelectedBanners(paginatedBanners.map(b => b.id));
    }
  };

  // Handle Select Banner
  const handleSelectBanner = (id) => {
    if (selectedBanners.includes(id)) {
      setSelectedBanners(selectedBanners.filter(bId => bId !== id));
    } else {
      setSelectedBanners([...selectedBanners, id]);
    }
  };

  // Handle Bulk Action
  const handleBulkAction = () => {
    if (!bulkAction) return;
    
    switch(bulkAction) {
      case 'activate':
        setBanners(banners.map(b => 
          selectedBanners.includes(b.id) ? { ...b, status: 'active' } : b
        ));
        break;
      case 'deactivate':
        setBanners(banners.map(b => 
          selectedBanners.includes(b.id) ? { ...b, status: 'inactive' } : b
        ));
        break;
      case 'delete':
        setShowDeleteModal(true);
        break;
      default:
        break;
    }
  };

  // Handle Image Upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({
          ...formData,
          image: file,
          imagePreview: reader.result
        });
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (showAddModal) {
      // Add new banner
      const newBanner = {
        id: banners.length + 1,
        ...formData,
        impressions: 0,
        clicks: 0,
        ctr: 0,
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0]
      };
      setBanners([newBanner, ...banners]);
      setShowAddModal(false);
    } else if (showEditModal) {
      // Edit banner
      setBanners(banners.map(b => 
        b.id === selectedBanner.id ? { ...b, ...formData, updatedAt: new Date().toISOString().split('T')[0] } : b
      ));
      setShowEditModal(false);
    }
    resetForm();
  };

  // Reset Form
  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      image: null,
      imagePreview: '',
      link: '',
      linkText: 'Learn More',
      position: 'homepage',
      placement: 'hero',
      startDate: '',
      endDate: '',
      status: 'active',
      priority: 1,
      targetAudience: 'all',
      deviceTypes: ['desktop', 'mobile', 'tablet'],
      backgroundColor: '#6B46C1',
      textColor: '#FFFFFF',
      buttonColor: '#ED64A6',
      buttonTextColor: '#FFFFFF',
      impressions: 0,
      clicks: 0,
      ctr: 0
    });
    setSelectedBanner(null);
  };

  // Edit Banner
  const handleEdit = (banner) => {
    setSelectedBanner(banner);
    setFormData({
      title: banner.title,
      description: banner.description,
      image: banner.image,
      imagePreview: banner.image,
      link: banner.link,
      linkText: banner.linkText,
      position: banner.position,
      placement: banner.placement,
      startDate: banner.startDate,
      endDate: banner.endDate,
      status: banner.status,
      priority: banner.priority,
      targetAudience: banner.targetAudience,
      deviceTypes: banner.deviceTypes,
      backgroundColor: banner.backgroundColor,
      textColor: banner.textColor,
      buttonColor: banner.buttonColor,
      buttonTextColor: banner.buttonTextColor,
      impressions: banner.impressions,
      clicks: banner.clicks,
      ctr: banner.ctr
    });
    setShowEditModal(true);
  };

  // Delete Banner
  const handleDelete = () => {
    if (selectedBanner) {
      setBanners(banners.filter(b => b.id !== selectedBanner.id));
      setShowDeleteModal(false);
      setSelectedBanner(null);
    } else if (selectedBanners.length > 0) {
      setBanners(banners.filter(b => !selectedBanners.includes(b.id)));
      setSelectedBanners([]);
      setShowDeleteModal(false);
    }
  };

  // Toggle Status
  const toggleStatus = (id) => {
    setBanners(banners.map(b => 
      b.id === id ? { ...b, status: b.status === 'active' ? 'inactive' : 'active' } : b
    ));
  };

  // Get Status Badge
  const getStatusBadge = (status) => {
    switch(status) {
      case 'active':
        return <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded-lg text-xs font-medium">Active</span>;
      case 'inactive':
        return <span className="px-2 py-1 bg-gray-500/20 text-gray-400 rounded-lg text-xs font-medium">Inactive</span>;
      case 'scheduled':
        return <span className="px-2 py-1 bg-yellow-500/20 text-yellow-400 rounded-lg text-xs font-medium">Scheduled</span>;
      case 'draft':
        return <span className="px-2 py-1 bg-purple-500/20 text-purple-400 rounded-lg text-xs font-medium">Draft</span>;
      case 'expired':
        return <span className="px-2 py-1 bg-red-500/20 text-red-400 rounded-lg text-xs font-medium">Expired</span>;
      default:
        return <span className="px-2 py-1 bg-gray-500/20 text-gray-400 rounded-lg text-xs font-medium">{status}</span>;
    }
  };

  // Get Position Badge
  const getPositionBadge = (position) => {
    switch(position) {
      case 'homepage':
        return <span className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded-lg text-xs font-medium">Homepage</span>;
      case 'events':
        return <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded-lg text-xs font-medium">Events</span>;
      case 'category':
        return <span className="px-2 py-1 bg-purple-500/20 text-purple-400 rounded-lg text-xs font-medium">Category</span>;
      case 'checkout':
        return <span className="px-2 py-1 bg-orange-500/20 text-orange-400 rounded-lg text-xs font-medium">Checkout</span>;
      default:
        return <span className="px-2 py-1 bg-gray-500/20 text-gray-400 rounded-lg text-xs font-medium">{position}</span>;
    }
  };

  return (
    <div className="mt-20 min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      
      {/* Header */}
      <div className="bg-white/5 backdrop-blur-md border-b border-white/10 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-white flex items-center">
                <MdDashboard className="mr-3 text-purple-400" />
                Banner Management
              </h1>
              <p className="text-sm text-gray-400 mt-1">
                Create, manage and track your promotional banners
              </p>
            </div>
            
            <div className="flex items-center space-x-3">
              <button 
                onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-gray-400 hover:text-white transition-colors"
              >
                {viewMode === 'grid' ? <FaTabletAlt /> : <FaDesktop />}
              </button>
              
              <button 
                onClick={() => setShowAddModal(true)}
                className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:shadow-lg hover:shadow-purple-500/30 transition-all flex items-center space-x-2"
              >
                <FaPlus />
                <span>Add New Banner</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-5 border border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Total Banners</p>
                <p className="text-2xl font-bold text-white mt-1">{banners.length}</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <MdDashboard className="text-white text-xl" />
              </div>
            </div>
            <div className="mt-3 text-xs text-green-400">
              ↑ 12% from last month
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-5 border border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Active Banners</p>
                <p className="text-2xl font-bold text-white mt-1">
                  {banners.filter(b => b.status === 'active').length}
                </p>
              </div>
              <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
                <FaEye className="text-green-400 text-xl" />
              </div>
            </div>
            <div className="mt-3 text-xs text-gray-400">
              {((banners.filter(b => b.status === 'active').length / banners.length) * 100).toFixed(0)}% of total
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-5 border border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Total Impressions</p>
                <p className="text-2xl font-bold text-white mt-1">
                  {banners.reduce((acc, b) => acc + b.impressions, 0).toLocaleString()}
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
                <FaEye className="text-blue-400 text-xl" />
              </div>
            </div>
            <div className="mt-3 text-xs text-green-400">
              ↑ 8.2% from last week
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-5 border border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Total Clicks</p>
                <p className="text-2xl font-bold text-white mt-1">
                  {banners.reduce((acc, b) => acc + b.clicks, 0).toLocaleString()}
                </p>
              </div>
              <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center">
                <FaMousePointer className="text-orange-400 text-xl" />
              </div>
            </div>
            <div className="mt-3 text-xs text-green-400">
              ↑ 15.3% from last week
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-5 border border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Avg. CTR</p>
                <p className="text-2xl font-bold text-white mt-1">
                  {(banners.reduce((acc, b) => acc + b.ctr, 0) / banners.length).toFixed(1)}%
                </p>
              </div>
              <div className="w-12 h-12 bg-pink-500/20 rounded-xl flex items-center justify-center">
                <FaChartLine className="text-pink-400 text-xl" />
              </div>
            </div>
            <div className="mt-3 text-xs text-green-400">
              ↑ 2.1% from last month
            </div>
          </div>
        </div>

        {/* Filters & Search */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center gap-4">
            
            {/* Search */}
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center">
                <FaSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search banners by title or description..."
                className="w-full pl-11 pr-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all"
              />
            </div>

            {/* Status Filter */}
            <div className="flex items-center space-x-2">
              <FaFilter className="text-gray-400" />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="scheduled">Scheduled</option>
                <option value="draft">Draft</option>
                <option value="expired">Expired</option>
              </select>
            </div>

            {/* Position Filter */}
            <select
              value={filterPosition}
              onChange={(e) => setFilterPosition(e.target.value)}
              className="px-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500"
            >
              <option value="all">All Positions</option>
              <option value="homepage">Homepage</option>
              <option value="events">Events</option>
              <option value="category">Category</option>
              <option value="checkout">Checkout</option>
            </select>

            {/* Reset Filters */}
            <button
              onClick={() => {
                setSearchTerm('');
                setFilterStatus('all');
                setFilterPosition('all');
              }}
              className="px-4 py-3 bg-white/5 hover:bg-white/10 rounded-xl text-gray-400 hover:text-white transition-colors"
            >
              <FaTimes />
            </button>
          </div>
        </div>

        {/* Bulk Actions */}
        {selectedBanners.length > 0 && (
          <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm rounded-2xl p-4 border border-purple-500/30 mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <span className="text-sm text-white">
                  {selectedBanners.length} banner(s) selected
                </span>
                <button
                  onClick={handleSelectAll}
                  className="text-xs text-gray-400 hover:text-white transition-colors"
                >
                  {selectedBanners.length === paginatedBanners.length ? 'Deselect All' : 'Select All'}
                </button>
              </div>
              
              <div className="flex items-center space-x-3">
                <select
                  value={bulkAction}
                  onChange={(e) => setBulkAction(e.target.value)}
                  className="px-4 py-2 bg-white/10 border border-white/10 rounded-lg text-white text-sm focus:outline-none"
                >
                  <option value="">Bulk Actions</option>
                  <option value="activate">Activate</option>
                  <option value="deactivate">Deactivate</option>
                  <option value="delete">Delete</option>
                </select>
                
                <button
                  onClick={handleBulkAction}
                  disabled={!bulkAction}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    bulkAction
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-lg'
                      : 'bg-white/5 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  Apply
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Banners Grid/List */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center">
                <FaTicketAlt className="text-purple-400 text-lg animate-pulse" />
              </div>
            </div>
          </div>
        ) : (
          <>
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginatedBanners.map((banner) => (
                  <motion.div
                    key={banner.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    whileHover={{ y: -5 }}
                    className="group bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden hover:border-purple-500/50 transition-all duration-300"
                  >
                    {/* Banner Preview */}
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={banner.image} 
                        alt={banner.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                      
                      {/* Checkbox */}
                      <div className="absolute top-3 left-3">
                        <input
                          type="checkbox"
                          checked={selectedBanners.includes(banner.id)}
                          onChange={() => handleSelectBanner(banner.id)}
                          className="w-4 h-4 bg-white/10 border border-white/30 rounded checked:bg-gradient-to-r from-purple-500 to-pink-500 focus:ring-0"
                        />
                      </div>

                      {/* Status Badge */}
                      <div className="absolute top-3 right-3">
                        {getStatusBadge(banner.status)}
                      </div>

                      {/* Position Badge */}
                      <div className="absolute bottom-3 left-3">
                        {getPositionBadge(banner.position)}
                      </div>

                      {/* Priority */}
                      <div className="absolute bottom-3 right-3 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-lg">
                        <span className="text-xs text-white">Prio {banner.priority}</span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <h3 className="text-lg font-semibold text-white mb-1 line-clamp-1">
                        {banner.title}
                      </h3>
                      <p className="text-sm text-gray-400 mb-3 line-clamp-2">
                        {banner.description}
                      </p>

                      {/* Stats */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="flex items-center space-x-1">
                            <FaEye className="text-xs text-gray-500" />
                            <span className="text-xs text-gray-400">{banner.impressions.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <FaMousePointer className="text-xs text-gray-500" />
                            <span className="text-xs text-gray-400">{banner.clicks.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <FaChartLine className="text-xs text-gray-500" />
                            <span className="text-xs text-gray-400">{banner.ctr}%</span>
                          </div>
                        </div>
                      </div>

                      {/* Dates */}
                      <div className="flex items-center text-xs text-gray-500 mb-4">
                        <FaRegCalendarAlt className="mr-1" />
                        <span>{banner.startDate} - {banner.endDate}</span>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center justify-between pt-3 border-t border-white/10">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => toggleStatus(banner.id)}
                            className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors"
                            title={banner.status === 'active' ? 'Deactivate' : 'Activate'}
                          >
                            {banner.status === 'active' ? <FaEye /> : <FaEyeSlash />}
                          </button>
                          <button
                            onClick={() => {
                              setSelectedBanner(banner);
                              setShowPreviewModal(true);
                            }}
                            className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors"
                            title="Preview"
                          >
                            <MdVisibility />
                          </button>
                          <button
                            onClick={() => handleEdit(banner)}
                            className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors"
                            title="Edit"
                          >
                            <FaEdit />
                          </button>
                          <button
                            onClick={() => {
                              setSelectedBanner(banner);
                              setShowDeleteModal(true);
                            }}
                            className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-red-400 transition-colors"
                            title="Delete"
                          >
                            <FaTrash />
                          </button>
                        </div>
                        
                        <Link 
                          to={banner.link}
                          className="text-xs text-purple-400 hover:text-purple-300 transition-colors"
                        >
                          View →
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden">
                <table className="w-full">
                  <thead className="bg-white/5 border-b border-white/10">
                    <tr>
                      <th className="px-6 py-4">
                        <input
                          type="checkbox"
                          checked={selectedBanners.length === paginatedBanners.length}
                          onChange={handleSelectAll}
                          className="w-4 h-4 bg-white/10 border border-white/30 rounded checked:bg-gradient-to-r from-purple-500 to-pink-500 focus:ring-0"
                        />
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                        <button onClick={() => handleSort('title')} className="flex items-center space-x-1">
                          <span>Banner</span>
                          {sortConfig.key === 'title' && (
                            <span>{sortConfig.direction === 'asc' ? <FaArrowUp /> : <FaArrowDown />}</span>
                          )}
                        </button>
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                        Position
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                        <button onClick={() => handleSort('priority')} className="flex items-center space-x-1">
                          <span>Priority</span>
                          {sortConfig.key === 'priority' && (
                            <span>{sortConfig.direction === 'asc' ? <FaArrowUp /> : <FaArrowDown />}</span>
                          )}
                        </button>
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                        <button onClick={() => handleSort('impressions')} className="flex items-center space-x-1">
                          <span>Impressions</span>
                          {sortConfig.key === 'impressions' && (
                            <span>{sortConfig.direction === 'asc' ? <FaArrowUp /> : <FaArrowDown />}</span>
                          )}
                        </button>
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                        <button onClick={() => handleSort('clicks')} className="flex items-center space-x-1">
                          <span>Clicks</span>
                          {sortConfig.key === 'clicks' && (
                            <span>{sortConfig.direction === 'asc' ? <FaArrowUp /> : <FaArrowDown />}</span>
                          )}
                        </button>
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                        <button onClick={() => handleSort('ctr')} className="flex items-center space-x-1">
                          <span>CTR</span>
                          {sortConfig.key === 'ctr' && (
                            <span>{sortConfig.direction === 'asc' ? <FaArrowUp /> : <FaArrowDown />}</span>
                          )}
                        </button>
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedBanners.map((banner) => (
                      <tr key={banner.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4">
                          <input
                            type="checkbox"
                            checked={selectedBanners.includes(banner.id)}
                            onChange={() => handleSelectBanner(banner.id)}
                            className="w-4 h-4 bg-white/10 border border-white/30 rounded checked:bg-gradient-to-r from-purple-500 to-pink-500 focus:ring-0"
                          />
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 rounded-lg overflow-hidden">
                              <img src={banner.image} alt={banner.title} className="w-full h-full object-cover" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-white">{banner.title}</p>
                              <p className="text-xs text-gray-400 line-clamp-1">{banner.description}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          {getPositionBadge(banner.position)}
                        </td>
                        <td className="px-6 py-4">
                          {getStatusBadge(banner.status)}
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-white">{banner.priority}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-white">{banner.impressions.toLocaleString()}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-white">{banner.clicks.toLocaleString()}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-white">{banner.ctr}%</span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => toggleStatus(banner.id)}
                              className="p-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors"
                            >
                              {banner.status === 'active' ? <FaEye /> : <FaEyeSlash />}
                            </button>
                            <button
                              onClick={() => handleEdit(banner)}
                              className="p-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors"
                            >
                              <FaEdit />
                            </button>
                            <button
                              onClick={() => {
                                setSelectedBanner(banner);
                                setShowDeleteModal(true);
                              }}
                              className="p-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-red-400 transition-colors"
                            >
                              <FaTrash />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}

        {/* Pagination */}
        {!loading && totalPages > 1 && (
          <div className="mt-8 flex items-center justify-between">
            <div className="text-sm text-gray-400">
              Showing {((currentPage - 1) * itemsPerPage) + 1} - {Math.min(currentPage * itemsPerPage, filteredBanners.length)} of {filteredBanners.length} banners
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className={`w-10 h-10 flex items-center justify-center rounded-xl transition-colors ${
                  currentPage === 1
                    ? 'bg-white/5 text-gray-600 cursor-not-allowed'
                    : 'bg-white/10 hover:bg-white/20 text-white'
                }`}
              >
                <FaChevronLeft />
              </button>
              
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-10 h-10 rounded-xl transition-colors ${
                    currentPage === i + 1
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                      : 'bg-white/10 hover:bg-white/20 text-gray-400'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              
              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className={`w-10 h-10 flex items-center justify-center rounded-xl transition-colors ${
                  currentPage === totalPages
                    ? 'bg-white/5 text-gray-600 cursor-not-allowed'
                    : 'bg-white/10 hover:bg-white/20 text-white'
                }`}
              >
                <FaChevronRight />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Add/Edit Banner Modal */}
      <AnimatePresence>
        {(showAddModal || showEditModal) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-slate-900 to-purple-900 rounded-3xl shadow-2xl border border-white/10"
            >
              {/* Modal Header */}
              <div className="sticky top-0 bg-white/5 backdrop-blur-md border-b border-white/10 p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-white">
                    {showAddModal ? 'Create New Banner' : 'Edit Banner'}
                  </h2>
                  <button
                    onClick={() => {
                      setShowAddModal(false);
                      setShowEditModal(false);
                      resetForm();
                    }}
                    className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-xl flex items-center justify-center text-gray-400 hover:text-white transition-colors"
                  >
                    <FaTimes />
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  
                  {/* Left Column */}
                  <div className="space-y-5">
                    {/* Title */}
                    <div>
                      <label className="block text-xs font-medium text-gray-400 mb-2">
                        BANNER TITLE *
                      </label>
                      <input
                        type="text"
                        value={formData.title}
                        onChange={(e) => setFormData({...formData, title: e.target.value})}
                        className="w-full px-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all"
                        placeholder="e.g. Coldplay Concert 2026"
                        required
                      />
                    </div>

                    {/* Description */}
                    <div>
                      <label className="block text-xs font-medium text-gray-400 mb-2">
                        DESCRIPTION
                      </label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                        rows="3"
                        className="w-full px-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all resize-none"
                        placeholder="Brief description of the banner"
                      />
                    </div>

                    {/* Link */}
                    <div>
                      <label className="block text-xs font-medium text-gray-400 mb-2">
                        LINK URL *
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center">
                          <FaLink className="text-gray-500" />
                        </div>
                        <input
                          type="url"
                          value={formData.link}
                          onChange={(e) => setFormData({...formData, link: e.target.value})}
                          className="w-full pl-11 pr-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all"
                          placeholder="https://eventhub.com/events/..."
                          required
                        />
                      </div>
                    </div>

                    {/* Link Text */}
                    <div>
                      <label className="block text-xs font-medium text-gray-400 mb-2">
                        BUTTON TEXT
                      </label>
                      <input
                        type="text"
                        value={formData.linkText}
                        onChange={(e) => setFormData({...formData, linkText: e.target.value})}
                        className="w-full px-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
                        placeholder="Learn More"
                      />
                    </div>

                    {/* Position & Placement */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-gray-400 mb-2">
                          POSITION
                        </label>
                        <select
                          value={formData.position}
                          onChange={(e) => setFormData({...formData, position: e.target.value})}
                          className="w-full px-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500"
                        >
                          <option value="homepage">Homepage</option>
                          <option value="events">Events Page</option>
                          <option value="category">Category Page</option>
                          <option value="checkout">Checkout Page</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-400 mb-2">
                          PLACEMENT
                        </label>
                        <select
                          value={formData.placement}
                          onChange={(e) => setFormData({...formData, placement: e.target.value})}
                          className="w-full px-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500"
                        >
                          <option value="hero">Hero Banner</option>
                          <option value="featured">Featured</option>
                          <option value="sidebar">Sidebar</option>
                          <option value="bottom">Bottom</option>
                        </select>
                      </div>
                    </div>

                    {/* Dates */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-gray-400 mb-2">
                          START DATE *
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center">
                            <FaCalendarAlt className="text-gray-500" />
                          </div>
                          <input
                            type="date"
                            value={formData.startDate}
                            onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                            className="w-full pl-11 pr-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500"
                            required
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-400 mb-2">
                          END DATE *
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center">
                            <FaCalendarAlt className="text-gray-500" />
                          </div>
                          <input
                            type="date"
                            value={formData.endDate}
                            onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                            className="w-full pl-11 pr-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500"
                            required
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="space-y-5">
                    {/* Image Upload */}
                    <div>
                      <label className="block text-xs font-medium text-gray-400 mb-2">
                        BANNER IMAGE *
                      </label>
                      <div className="relative group">
                        {formData.imagePreview ? (
                          <div className="relative h-48 rounded-xl overflow-hidden">
                            <img 
                              src={formData.imagePreview} 
                              alt="Preview"
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                              <button
                                type="button"
                                onClick={() => document.getElementById('banner-image').click()}
                                className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-white text-sm font-medium transition-colors"
                              >
                                Change Image
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div 
                            onClick={() => document.getElementById('banner-image').click()}
                            className="h-48 bg-white/5 border-2 border-dashed border-white/10 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-purple-500/50 hover:bg-white/10 transition-all group"
                          >
                            <MdImage className="text-4xl text-gray-500 group-hover:text-purple-400 mb-2" />
                            <p className="text-sm text-gray-400 group-hover:text-white">
                              Click to upload banner image
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              Recommended: 1920x600px
                            </p>
                          </div>
                        )}
                        <input
                          id="banner-image"
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </div>
                    </div>

                    {/* Status & Priority */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-gray-400 mb-2">
                          STATUS
                        </label>
                        <select
                          value={formData.status}
                          onChange={(e) => setFormData({...formData, status: e.target.value})}
                          className="w-full px-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500"
                        >
                          <option value="active">Active</option>
                          <option value="inactive">Inactive</option>
                          <option value="scheduled">Scheduled</option>
                          <option value="draft">Draft</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-400 mb-2">
                          PRIORITY
                        </label>
                        <input
                          type="number"
                          value={formData.priority}
                          onChange={(e) => setFormData({...formData, priority: parseInt(e.target.value)})}
                          min="1"
                          max="10"
                          className="w-full px-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500"
                        />
                      </div>
                    </div>

                    {/* Target Audience */}
                    <div>
                      <label className="block text-xs font-medium text-gray-400 mb-2">
                        TARGET AUDIENCE
                      </label>
                      <select
                        value={formData.targetAudience}
                        onChange={(e) => setFormData({...formData, targetAudience: e.target.value})}
                        className="w-full px-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500"
                      >
                        <option value="all">All Users</option>
                        <option value="music_lovers">Music Lovers</option>
                        <option value="sports_fans">Sports Fans</option>
                        <option value="professionals">Professionals</option>
                        <option value="foodies">Foodies</option>
                        <option value="students">Students</option>
                      </select>
                    </div>

                    {/* Device Targeting */}
                    <div>
                      <label className="block text-xs font-medium text-gray-400 mb-3">
                        DEVICE TARGETING
                      </label>
                      <div className="flex items-center space-x-4">
                        <label className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            checked={formData.deviceTypes.includes('desktop')}
                            onChange={(e) => {
                              const types = e.target.checked
                                ? [...formData.deviceTypes, 'desktop']
                                : formData.deviceTypes.filter(t => t !== 'desktop');
                              setFormData({...formData, deviceTypes: types});
                            }}
                            className="w-4 h-4 bg-white/10 border border-white/30 rounded checked:bg-gradient-to-r from-purple-500 to-pink-500"
                          />
                          <span className="text-sm text-gray-400">Desktop</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            checked={formData.deviceTypes.includes('mobile')}
                            onChange={(e) => {
                              const types = e.target.checked
                                ? [...formData.deviceTypes, 'mobile']
                                : formData.deviceTypes.filter(t => t !== 'mobile');
                              setFormData({...formData, deviceTypes: types});
                            }}
                            className="w-4 h-4 bg-white/10 border border-white/30 rounded checked:bg-gradient-to-r from-purple-500 to-pink-500"
                          />
                          <span className="text-sm text-gray-400">Mobile</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            checked={formData.deviceTypes.includes('tablet')}
                            onChange={(e) => {
                              const types = e.target.checked
                                ? [...formData.deviceTypes, 'tablet']
                                : formData.deviceTypes.filter(t => t !== 'tablet');
                              setFormData({...formData, deviceTypes: types});
                            }}
                            className="w-4 h-4 bg-white/10 border border-white/30 rounded checked:bg-gradient-to-r from-purple-500 to-pink-500"
                          />
                          <span className="text-sm text-gray-400">Tablet</span>
                        </label>
                      </div>
                    </div>

                    {/* Colors */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-gray-400 mb-2">
                          BACKGROUND COLOR
                        </label>
                        <div className="flex items-center space-x-2">
                          <input
                            type="color"
                            value={formData.backgroundColor}
                            onChange={(e) => setFormData({...formData, backgroundColor: e.target.value})}
                            className="w-10 h-10 bg-white/10 border border-white/10 rounded-lg cursor-pointer"
                          />
                          <input
                            type="text"
                            value={formData.backgroundColor}
                            onChange={(e) => setFormData({...formData, backgroundColor: e.target.value})}
                            className="flex-1 px-3 py-2 bg-white/10 border border-white/10 rounded-lg text-white text-xs focus:outline-none focus:border-purple-500"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-400 mb-2">
                          BUTTON COLOR
                        </label>
                        <div className="flex items-center space-x-2">
                          <input
                            type="color"
                            value={formData.buttonColor}
                            onChange={(e) => setFormData({...formData, buttonColor: e.target.value})}
                            className="w-10 h-10 bg-white/10 border border-white/10 rounded-lg cursor-pointer"
                          />
                          <input
                            type="text"
                            value={formData.buttonColor}
                            onChange={(e) => setFormData({...formData, buttonColor: e.target.value})}
                            className="flex-1 px-3 py-2 bg-white/10 border border-white/10 rounded-lg text-white text-xs focus:outline-none focus:border-purple-500"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="sticky bottom-0 bg-white/5 backdrop-blur-md border-t border-white/10 p-6 -mx-6 -mb-6 mt-6">
                  <div className="flex items-center justify-end space-x-3">
                    <button
                      type="button"
                      onClick={() => {
                        setShowAddModal(false);
                        setShowEditModal(false);
                        resetForm();
                      }}
                      className="px-6 py-2.5 bg-white/5 hover:bg-white/10 rounded-xl text-gray-400 hover:text-white transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:shadow-lg hover:shadow-purple-500/30 transition-all flex items-center space-x-2"
                    >
                      <FaRegSave />
                      <span>{showAddModal ? 'Create Banner' : 'Save Changes'}</span>
                    </button>
                  </div>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Preview Modal */}
      <AnimatePresence>
        {showPreviewModal && selectedBanner && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative w-full max-w-4xl bg-gradient-to-br from-slate-900 to-purple-900 rounded-3xl shadow-2xl border border-white/10 overflow-hidden"
            >
              {/* Modal Header */}
              <div className="bg-white/5 backdrop-blur-md border-b border-white/10 p-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-white">Banner Preview</h3>
                  <button
                    onClick={() => setShowPreviewModal(false)}
                    className="w-8 h-8 bg-white/5 hover:bg-white/10 rounded-lg flex items-center justify-center text-gray-400 hover:text-white"
                  >
                    <FaTimes />
                  </button>
                </div>
              </div>

              {/* Preview Content */}
              <div className="p-6">
                <div 
                  className="relative rounded-2xl overflow-hidden"
                  style={{ backgroundColor: selectedBanner.backgroundColor }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />
                  <img 
                    src={selectedBanner.image} 
                    alt={selectedBanner.title}
                    className="w-full h-64 object-cover mix-blend-overlay"
                  />
                  <div className="absolute inset-0 flex items-center">
                    <div className="px-8 lg:px-12">
                      <h2 
                        className="text-3xl lg:text-4xl font-bold mb-2"
                        style={{ color: selectedBanner.textColor }}
                      >
                        {selectedBanner.title}
                      </h2>
                      <p 
                        className="text-sm lg:text-base mb-4 max-w-lg"
                        style={{ color: `${selectedBanner.textColor}CC` }}
                      >
                        {selectedBanner.description}
                      </p>
                      <button
                        className="px-6 py-2.5 rounded-lg text-sm font-medium transition-all hover:scale-105"
                        style={{
                          backgroundColor: selectedBanner.buttonColor,
                          color: selectedBanner.buttonTextColor
                        }}
                      >
                        {selectedBanner.linkText}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Banner Info */}
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="bg-white/5 rounded-xl p-4">
                    <p className="text-xs text-gray-400 mb-1">Position</p>
                    <p className="text-sm text-white font-medium capitalize">
                      {selectedBanner.position} - {selectedBanner.placement}
                    </p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4">
                    <p className="text-xs text-gray-400 mb-1">Schedule</p>
                    <p className="text-sm text-white font-medium">
                      {selectedBanner.startDate} to {selectedBanner.endDate}
                    </p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4">
                    <p className="text-xs text-gray-400 mb-1">Target Audience</p>
                    <p className="text-sm text-white font-medium capitalize">
                      {selectedBanner.targetAudience}
                    </p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4">
                    <p className="text-xs text-gray-400 mb-1">Devices</p>
                    <p className="text-sm text-white font-medium">
                      {selectedBanner.deviceTypes.join(', ')}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {showDeleteModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative w-full max-w-md bg-gradient-to-br from-slate-900 to-purple-900 rounded-2xl shadow-2xl border border-white/10 p-6"
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-red-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <FaTrash className="text-red-400 text-2xl" />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-2">
                  Delete Banner
                </h3>
                
                <p className="text-gray-400 text-sm mb-6">
                  {selectedBanner 
                    ? `Are you sure you want to delete "${selectedBanner.title}"?`
                    : `Are you sure you want to delete ${selectedBanners.length} selected banner(s)?`
                  }
                  <br />
                  <span className="text-red-400 text-xs mt-2 block">
                    This action cannot be undone.
                  </span>
                </p>

                <div className="flex items-center justify-center space-x-3">
                  <button
                    onClick={() => {
                      setShowDeleteModal(false);
                      setSelectedBanner(null);
                    }}
                    className="px-6 py-2.5 bg-white/5 hover:bg-white/10 rounded-xl text-gray-400 hover:text-white transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleDelete}
                    className="px-6 py-2.5 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-xl hover:shadow-lg hover:shadow-red-500/30 transition-all"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Banner;