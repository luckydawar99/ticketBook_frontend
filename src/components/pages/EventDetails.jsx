import React, { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaUser,
  FaStar,
  FaTag,
  FaTicketAlt,
  FaRupeeSign,
  FaShoppingCart,
  FaTimes,
  FaHeart,
  FaShare,
  FaChevronLeft,
  FaChevronRight,
  FaCheckCircle,
  FaChair,
  FaCrown,
  FaMusic,
  FaRegClock,
  FaMapPin,
  FaSpinner,
  FaExclamationTriangle,
  FaInfoCircle,
  FaLock,
  FaShieldAlt,
  FaTrash,
  FaCreditCard,
  FaPhone,
  FaEnvelope,
  FaPrint,
  FaDownload,
  FaEye,
  FaQrcode,
  FaWallet,
  FaGooglePay,
  FaCheck,
  FaArrowRight,
  FaArrowLeft,
  FaCircle,
  FaCopy,
  FaExternalLinkAlt,
  FaBolt,
  FaGift,
  FaPercent,
  FaUserCircle,
  FaMobile,
  FaLaptop,
  FaHistory,
} from "react-icons/fa";
import {
  MdEvent,
  MdLocationOn,
  MdDiscount,
  MdVerified,
  MdWarning,
  MdOutlineQrCodeScanner,
} from "react-icons/md";
import {
  GiTicket,
  GiPartyPopper,
  GiMicrophone,
  GiCash,
  GiWallet,
  GiConfirmed,
} from "react-icons/gi";
import {
  BsFillLightningFill,
  BsFillCalendarCheckFill,
  BsClockHistory,
  BsQrCodeScan,
} from "react-icons/bs";
import {
  AiFillStar,
  AiOutlineStar,
  AiFillSafetyCertificate,
  AiOutlineCheckCircle,
} from "react-icons/ai";
import { IoLocationSharp, IoTimeSharp, IoQrCodeOutline } from "react-icons/io5";
import {
  RiVipCrownFill,
  RiDiscountPercentFill,
  RiTimerFill,
  RiBankCardFill,
  RiSecurePaymentFill,
} from "react-icons/ri";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { jsPDF } from "jspdf";
import "jspdf-autotable";
import Confetti from "react-confetti";
import "./Eventdetails.css";

const EventDetails = () => {
  const [eventDetails, setEventDetails] = useState(null);
  const [bookingList, setBookingList] = useState([]);
  const [bookingDetails, setBookingDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [showSeatModal, setShowSeatModal] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [activeTab, setActiveTab] = useState("details");

  // Booking Flow States
  const [currentStep, setCurrentStep] = useState(1); // 1: Select Seats, 2: Review & Create Booking, 3: Payment, 4: Confirm
  const [bookingId, setBookingId] = useState(null);
  const [myReservedSeats, setMyReservedSeats] = useState([]);
  const [reservationTimer, setReservationTimer] = useState(null);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("razorpay");
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [showReservedSeatsModal, setShowReservedSeatsModal] = useState(false);
  const [selectedReservedSeats, setSelectedReservedSeats] = useState([]);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showTicketModal, setShowTicketModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [razorpayLoaded, setRazorpayLoaded] = useState(false);
  const [paymentVerification, setPaymentVerification] = useState({
    status: "pending",
  });
  const [copied, setCopied] = useState(false);
  const [tempBooking, setTempBooking] = useState(null); // Store booking before payment

  const ticketRef = useRef(null);
  const api = import.meta.env.VITE_API_URL || "http://localhost:3000/api/";
  const { id } = useParams();
  const navigate = useNavigate();
  // Load Razorpay script
  useEffect(() => {
    const loadRazorpay = () => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => setRazorpayLoaded(true);
      script.onerror = () => {
        console.error("Razorpay SDK failed to load");
        toast.error("Payment system unavailable. Please try again.");
      };
      document.body.appendChild(script);
    };
    loadRazorpay();
  }, []);

  // Get current user from token
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const base64Url = token.split(".")[1];
        const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
        const jsonPayload = decodeURIComponent(
          atob(base64)
            .split("")
            .map(function (c) {
              return "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2);
            })
            .join(""),
        );
        const user = JSON.parse(jsonPayload);
        setCurrentUser(user);
      } catch (error) {
        console.error("Error decoding token:", error);
      }
    }
  }, []);

  async function fetchEventDetails() {
    try {
      setLoading(true);
      const res = await axios.get(`${api}events/${id}`);
      setEventDetails(res.data.data);
      setError(null);

      if (currentUser) {
        const userReserved =
          res.data.data.seatLayout?.filter(
            (seat) =>
              seat.status === "reserved" && seat.reservedBy === currentUser.id,
          ) || [];
        setMyReservedSeats(userReserved);
      }
    } catch (error) {
      setError(error.response?.data?.message || "Error fetching event details");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchEventDetails();
  }, [id, currentUser]);

  // Timer effect for reservation
  useEffect(() => {
    let interval;
    if (reservationTimer && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            handleReservationExpiry();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [reservationTimer, timeLeft]);

  const handleReservationExpiry = async () => {
    toast.warning("⏰ Reservation time expired! Seats released.");
    if (myReservedSeats.length > 0) {
      try {
        const data = { seatNumbers: myReservedSeats.map((s) => s.seatNumber) };
        const options = {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        };
        await axios.post(
          `${api}events/${eventDetails?._id}/seats/release-expired`,
          data,
          options,
        );

        setMyReservedSeats([]);
        setSelectedReservedSeats([]);
        setCurrentStep(1);
        setReservationTimer(null);
        setTimeLeft(300);
        setTempBooking(null);
        fetchEventDetails();
      } catch (error) {
        console.error("Error releasing expired seats:", error);
      }
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return {
      day: date.toLocaleDateString("en-US", { weekday: "short" }),
      date: date.toLocaleDateString("en-US", { day: "numeric" }),
      month: date.toLocaleDateString("en-US", { month: "short" }),
      year: date.getFullYear(),
      full: date.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    };
  };

  const calculateDiscountedPrice = (price) => {
    if (eventDetails?.discount) {
      return price - (price * eventDetails.discount) / 100;
    }
    return price;
  };

  const toggleSeatSelection = (seat) => {
    if (!isAuthenticated()) {
      toast.info("Please login to select seats");
      navigate("/login");
      return;
    }

    setSelectedSeats((prev) => {
      const isSelected = prev.some((s) => s._id === seat._id);
      if (isSelected) {
        return prev.filter((s) => s._id !== seat._id);
      } else {
        if (seat.status !== "available") {
          toast.error("This seat is not available");
          return prev;
        }
        if (prev.length >= 10) {
          toast.warning("You can select maximum 10 seats at a time");
          return prev;
        }
        return [...prev, seat];
      }
    });
  };

  const toggleReservedSeatSelection = (seat) => {
    setSelectedReservedSeats((prev) => {
      const isSelected = prev.some((s) => s._id === seat._id);
      if (isSelected) {
        return prev.filter((s) => s._id !== seat._id);
      } else {
        return [...prev, seat];
      }
    });
  };

  const getTotalPrice = (seats = selectedSeats) => {
    return seats.reduce((total, seat) => {
      return total + calculateDiscountedPrice(seat.price);
    }, 0);
  };

  const isAuthenticated = () => {
    return !!localStorage.getItem("token");
  };

  // STEP 1: Reserve Seats
  async function handleSeatReservation() {
    if (!isAuthenticated()) {
      toast.error("Please login to reserve seats");
      navigate("/login");
      return;
    }

    if (selectedSeats.length === 0) {
      toast.warning("Please select at least one seat");
      return;
    }

    setIsProcessing(true);
    try {
      const data = {
        seatNumbers: selectedSeats.map((s) => s.seatNumber),
        section: selectedSeats[0].section,
        eventId: eventDetails._id,
      };

      const options = {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      };
      const res = await axios.post(`${api}bookings/reserve`, data, options);

      if (res.data.success) {
        const reservedSeatsWithUser = selectedSeats.map((seat) => ({
          ...seat,
          status: "reserved",
          reservedBy: currentUser.id,
          reservedAt: new Date().toISOString(),
          expiresAt: new Date(Date.now() + 5 * 60000).toISOString(),
        }));

        setMyReservedSeats((prev) => [...prev, ...reservedSeatsWithUser]);
        setBookingId(res.data.bookingId);

        // Move to step 2: Review & Create Booking
        setCurrentStep(2);
        setReservationTimer(true);
        setTimeLeft(300);

        toast.success(
          `✅ ${selectedSeats.length} seats reserved! Now create your booking.`,
        );

        const updatedSeats = eventDetails.seatLayout.map((seat) => {
          const reservedSeat = reservedSeatsWithUser.find(
            (s) => s.seatNumber === seat.seatNumber,
          );
          return reservedSeat || seat;
        });

        setEventDetails((prev) => ({
          ...prev,
          seatLayout: updatedSeats,
          availableSeats: prev.availableSeats - selectedSeats.length,
        }));

        setSelectedSeats([]);
        setShowSeatModal(false);
      }
    } catch (error) {
      console.error("Reservation error:", error);
      toast.error(error.response?.data?.message || "Failed to reserve seats");
    } finally {
      setIsProcessing(false);
    }
  }

  // STEP 2: Create Booking with all required fields
  const createBooking = async () => {
    const seatsToBook =
      selectedReservedSeats.length > 0
        ? selectedReservedSeats
        : myReservedSeats;

    if (seatsToBook.length === 0) {
      toast.warning("No seats selected for booking");
      return;
    }

    setIsProcessing(true);
    try {
      // Prepare seats data with all required fields
      const seatsData = seatsToBook.map((s) => ({
        seatNumber: s.seatNumber,
        price: calculateDiscountedPrice(s.price),
        row: s.row || "A",
        seatType: s.seatType || "regular",
      }));

      // Complete booking data with ALL required fields
      const bookingData = {
        // Basic Info
        section: seatsToBook[0].section,
        totalAmount: getTotalPrice(seatsToBook),

        // IDs
        userId: currentUser.id,
        eventId: eventDetails._id,

        // Seats Array
        seats: seatsData,

        // Status Fields
        bookingStatus: "pending", // Will be updated to 'confirmed' after payment
        paymentStatus: "pending", // Will be updated to 'completed' after payment

        // Payment Method (REQUIRED by validation)
        paymentMethod: paymentMethod, // 'razorpay', 'card', 'upi', etc.

        // Additional required fields that might be needed
        bookingDate: new Date().toISOString(),
        currency: "INR",

        // Optional but good to include
        discountApplied: eventDetails?.discount || 0,
        originalAmount: seatsToBook.reduce(
          (total, seat) => total + seat.price,
          0,
        ),

        // Metadata
        metadata: {
          reservedAt: seatsToBook[0]?.reservedAt || new Date().toISOString(),
          reservedSeats: seatsToBook.map((s) => s.seatNumber),
          eventTitle: eventDetails.title,
          eventDate: eventDetails.date,
          eventTime: eventDetails.time,
        },
      };

      console.log("🚀 Sending booking data:", bookingData); // Debug log

      const options = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
      };

      const res = await axios.post(`${api}bookings`, bookingData, options);

      if (res.data.success) {
        // Store the created booking temporarily
        setTempBooking(res.data.booking);
        setBookingId(res.data.booking._id);

        // Move to step 3: Payment
        setCurrentStep(3);
        setShowReservedSeatsModal(false);
        setShowPaymentModal(true);

        toast.success("✅ Booking created! Proceed to payment.");
      }
    } catch (error) {
      console.error("❌ Booking creation error:", error);
      console.error("Error response:", error.response?.data); // Debug log

      // Show detailed error message
      if (error.response?.data?.error) {
        const validationErrors = error.response.data.error;
        if (Array.isArray(validationErrors)) {
          validationErrors.forEach((err) => {
            toast.error(`${err.field}: ${err.message}`);
          });
        } else {
          toast.error(
            error.response.data.message || "Failed to create booking",
          );
        }
      } else {
        toast.error(
          error.response?.data?.message || "Failed to create booking",
        );
      }
    } finally {
      setIsProcessing(false);
    }
  };

  // STEP 3: Initialize Payment
  const initializeRazorpayPayment = async () => {
    if (!tempBooking) {
      toast.error("No booking found. Please create booking first.");
      return;
    }

    if (!razorpayLoaded) {
      toast.error("Payment system is loading. Please try again.");
      return;
    }

    setIsProcessing(true);
    try {
      // Create order on backend
      const orderData = {
        bookingId: tempBooking._id,
        amount: tempBooking.totalAmount,
        currency: "INR",
        eventId: eventDetails._id,
      };

      const options = {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      };
      const orderRes = await axios.post(
        `${api}payments/create-order`,
        orderData,
        options,
      );

      const razorpayOptions = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: orderRes.data.amount,
        currency: orderRes.data.currency,
        name: eventDetails.title,
        description: `Booking for ${tempBooking.seats?.length || myReservedSeats.length} seat(s)`,
        image: eventDetails.images?.[0] || "https://via.placeholder.com/150",
        order_id: orderRes.data.id,
        handler: function (response) {
          verifyPayment(response);
        },
        prefill: {
          name: currentUser?.name || "",
          email: currentUser?.email || "",
          contact: currentUser?.phone || "",
        },
        notes: {
          bookingId: tempBooking._id,
          eventId: eventDetails._id,
          userId: currentUser?.id,
        },
        theme: { color: "#7C3AED" },
        modal: {
          ondismiss: function () {
            setIsProcessing(false);
            toast.info("Payment cancelled. Your booking is pending.");
          },
        },
      };

      const razorpay = new window.Razorpay(razorpayOptions);
      razorpay.open();
    } catch (error) {
      console.error("Razorpay initialization error:", error);
      toast.error("Failed to initialize payment");
      setIsProcessing(false);
    }
  };

  // STEP 4: Verify Payment and Confirm Booking
  const verifyPayment = async (response) => {
    setIsProcessing(true);
    try {
      const verificationData = {
        razorpay_payment_id: response.razorpay_payment_id,
        razorpay_order_id: response.razorpay_order_id,
        razorpay_signature: response.razorpay_signature,
        bookingId: tempBooking._id,
        eventId: eventDetails._id,
      };

      const options = {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      };
      const res = await axios.post(
        `${api}payments/verify`,
        verificationData,
        options,
      );

      if (res.data.success) {
        setPaymentVerification({
          status: "success",
          transactionId: response.razorpay_payment_id,
          timestamp: new Date().toISOString(),
        });

        // Fetch the updated booking details
        await fetchBookingDetails(tempBooking._id);

        // Move to step 4: Confirmation
        setCurrentStep(4);
        setShowPaymentModal(false);
        setShowConfetti(true);
        setShowConfirmation(true);

        // Remove booked seats from reserved
        const bookedSeatNumbers =
          tempBooking.seats?.map((s) => s.seatNumber) ||
          myReservedSeats.map((s) => s.seatNumber);
        setMyReservedSeats((prev) =>
          prev.filter((seat) => !bookedSeatNumbers.includes(seat.seatNumber)),
        );

        setSelectedReservedSeats([]);
        setReservationTimer(null);

        toast.success("🎉 Payment successful! Booking confirmed.");

        // Refresh event details to update seat status
        fetchEventDetails();

        // Auto-download receipt after 2 seconds
        setTimeout(() => {
          if (selectedBooking) {
            downloadReceipt(selectedBooking);
          }
        }, 2000);

        // Stop confetti after 5 seconds
        setTimeout(() => setShowConfetti(false), 5000);
      } else {
        throw new Error("Payment verification failed");
      }
    } catch (error) {
      console.error("Payment verification error:", error);
      toast.error("Payment verification failed. Please contact support.");
      setPaymentVerification({ status: "failed" });
    } finally {
      setIsProcessing(false);
    }
  };

  // Fetch booking details after successful payment
  const fetchBookingDetails = async (bookingId) => {
    try {
      const options = {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      };
      const res = await axios.get(`${api}bookings/${bookingId}`, options);

      if (res.data.success) {
        setBookingDetails(res.data.data);
        setSelectedBooking(res.data.data);

        // Add to booking list
        setBookingList((prev) => {
          const exists = prev.some((b) => b._id === res.data.data._id);
          if (!exists) {
            return [res.data.data, ...prev];
          }
          return prev.map((b) =>
            b._id === res.data.data._id ? res.data.data : b,
          );
        });
      }
    } catch (error) {
      console.error("Error fetching booking details:", error);
    }
  };

  // Fetch user bookings
  const getMyBookings = async () => {
    try {
      const options = {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      };
      const res = await axios.get(`${api}bookings/myBookings`, options);
      setBookingList(res.data.data);
    } catch (error) {
      console.error("Error fetching bookings:", error);
    }
  };

  useEffect(() => {
    if (isAuthenticated()) {
      getMyBookings();
    }
  }, []);

  const getBookingDetails = async (bookingId) => {
    try {
      setIsProcessing(true);
      const options = {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      };
      const res = await axios.get(`${api}bookings/${bookingId}`, options);

      if (res.data.success) {
        setBookingDetails(res.data.data);
        setSelectedBooking(res.data.data);
        setShowTicketModal(true);
      }
    } catch (error) {
      console.error("Error fetching booking details:", error);
      toast.error(
        error.response?.data?.message || "Failed to fetch booking details",
      );
    } finally {
      setIsProcessing(false);
    }
  };

  // Cancel reserved seats
  async function handleCancelReservedSeats() {
    if (selectedReservedSeats.length === 0) {
      toast.warning("Please select seats to cancel");
      return;
    }

    if (!window.confirm("Cancel reservation for selected seats?")) return;

    setIsProcessing(true);
    try {
      const data = {
        seatNumbers: selectedReservedSeats.map((s) => s.seatNumber),
        eventId: eventDetails._id,
      };

      const options = {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      };
      const res = await axios.post(
        `${api}bookings/cancelReservation`,
        data,
        options,
      );

      if (res.data.success) {
        const cancelledSeatNumbers = selectedReservedSeats.map(
          (s) => s.seatNumber,
        );
        setMyReservedSeats((prev) =>
          prev.filter(
            (seat) => !cancelledSeatNumbers.includes(seat.seatNumber),
          ),
        );
        setSelectedReservedSeats([]);

        toast.info(`${selectedReservedSeats.length} seat(s) cancelled`);

        const updatedSeats = eventDetails.seatLayout.map((seat) => {
          if (cancelledSeatNumbers.includes(seat.seatNumber)) {
            return { ...seat, status: "available", reservedBy: null };
          }
          return seat;
        });

        setEventDetails((prev) => ({
          ...prev,
          seatLayout: updatedSeats,
          availableSeats: prev.availableSeats + selectedReservedSeats.length,
        }));

        if (myReservedSeats.length === selectedReservedSeats.length) {
          setReservationTimer(null);
          setCurrentStep(1);
          setTempBooking(null);
        }
      }
    } catch (error) {
      console.error("Cancel error:", error);
      toast.error("Failed to cancel reservation");
    } finally {
      setIsProcessing(false);
    }
  }

  // Cancel all reserved seats
  async function handleCancelAllReserved() {
    if (myReservedSeats.length === 0) return;
    if (!window.confirm("Cancel all reserved seats?")) return;

    setIsProcessing(true);
    try {
      const data = { seatNumbers: myReservedSeats.map((s) => s.seatNumber) };
      const options = {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      };
      const res = await axios.post(
        `${api}bookings/cancelAllReservations/${eventDetails._id}`,
        data,
        options,
      );

      if (res.data.success) {
        const cancelledSeats = myReservedSeats.map((s) => s.seatNumber);

        setMyReservedSeats([]);
        setSelectedReservedSeats([]);
        setReservationTimer(null);
        setCurrentStep(1);
        setTempBooking(null);

        toast.info("All reservations cancelled");

        const updatedSeats = eventDetails.seatLayout.map((seat) => {
          if (cancelledSeats.includes(seat.seatNumber)) {
            return { ...seat, status: "available", reservedBy: null };
          }
          return seat;
        });

        setEventDetails((prev) => ({
          ...prev,
          seatLayout: updatedSeats,
          availableSeats: prev.availableSeats + myReservedSeats.length,
        }));
      }
    } catch (error) {
      console.error("Cancel all error:", error);
      toast.error("Failed to cancel reservations");
    } finally {
      setIsProcessing(false);
    }
  }

  const groupSeatsBySection = () => {
    if (!eventDetails?.seatLayout) return {};
    return eventDetails.seatLayout.reduce((acc, seat) => {
      if (!acc[seat.section]) acc[seat.section] = [];
      acc[seat.section].push(seat);
      return acc;
    }, {});
  };

  const getSectionIcon = (section) => {
    if (section.toLowerCase().includes("vip"))
      return <RiVipCrownFill className="text-yellow-500" />;
    if (section === "A") return <FaCrown className="text-purple-500" />;
    if (section === "B") return <FaChair className="text-blue-500" />;
    return <FaChair className="text-green-500" />;
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  // Download PDF Receipt
  const downloadReceipt = async (booking) => {
    try {
      toast.info("📄 Generating receipt...");

      const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const primaryColor = [124, 58, 237]; // Purple

      // Header
      doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      doc.rect(0, 0, 210, 40, "F");

      doc.setTextColor(255, 255, 255);
      doc.setFontSize(24);
      doc.setFont("helvetica", "bold");
      doc.text("🎫 E-TICKET", 105, 20, { align: "center" });

      doc.setFontSize(12);
      doc.text("Booking Confirmation", 105, 30, { align: "center" });

      // Event details
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(18);
      doc.setFont("helvetica", "bold");
      doc.text(booking.event?.title || "Event", 20, 55);

      doc.setFontSize(11);
      doc.setFont("helvetica", "normal");

      const eventDate = new Date(booking.event?.date);
      const formattedEventDate = eventDate.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      });

      doc.text(`📅 Date: ${formattedEventDate}`, 20, 65);
      doc.text(`⏰ Time: ${booking.event?.time}`, 20, 72);
      doc.text(`📍 Venue: ${booking.event?.venue?.name}`, 20, 79);
      doc.text(
        `🏢 Address: ${booking.event?.venue?.address}, ${booking.event?.venue?.city}`,
        20,
        86,
      );

      // Booking Reference
      doc.setFontSize(10);
      doc.setTextColor(100, 100, 100);
      doc.text(`Booking Reference: ${booking.bookingReference}`, 20, 96);

      // User Details
      doc.setFontSize(11);
      doc.setTextColor(0, 0, 0);
      doc.text("Ticket Holder Information:", 20, 108);
      doc.setFontSize(10);
      doc.text(`Name: ${booking.user?.name}`, 25, 116);
      doc.text(`Email: ${booking.user?.email}`, 25, 123);
      doc.text(`Phone: ${booking.user?.phone}`, 25, 130);

      // Seats table
      doc.autoTable({
        startY: 140,
        head: [["Seat Number", "Row", "Price"]],
        body:
          booking.seats?.map((seat) => [
            seat.seatNumber,
            seat.row || "-",
            `₹${seat.price}`,
          ]) || [],
        foot: [["", "Total", `₹${booking.totalAmount}`]],
        theme: "striped",
        headStyles: { fillColor: primaryColor },
        footStyles: {
          fillColor: [240, 240, 240],
          textColor: [0, 0, 0],
          fontStyle: "bold",
        },
      });

      const finalY = doc.lastAutoTable.finalY + 10;

      // Payment Status
      doc.setFontSize(10);
      doc.text(
        `Payment Status: ${booking.paymentStatus?.toUpperCase()}`,
        20,
        finalY,
      );
      doc.text(
        `Booking Status: ${booking.status?.toUpperCase()}`,
        20,
        finalY + 7,
      );
      doc.text(
        `Booking Date: ${new Date(booking.bookingDate).toLocaleString()}`,
        20,
        finalY + 14,
      );
      doc.text(
        `Payment Method: ${booking.paymentMethod?.toUpperCase()}`,
        20,
        finalY + 21,
      );

      // Footer
      doc.setFillColor(240, 240, 240);
      doc.rect(0, 280, 210, 17, "F");
      doc.setTextColor(100, 100, 100);
      doc.setFontSize(8);
      doc.text(
        "This is your electronic ticket. Please show this at the entrance.",
        105,
        288,
        { align: "center" },
      );
      doc.text("For queries, contact support@eventapp.com", 105, 293, {
        align: "center",
      });

      doc.save(`${booking.event?.title || "Event"}_Ticket.pdf`);
      toast.success("✅ Receipt downloaded successfully!");
    } catch (error) {
      console.error("PDF generation error:", error);
      toast.error("Failed to generate receipt");
    }
  };

  // Booking Steps Component
  const BookingSteps = () => (
    <div className="mb-8">
      <div className="flex items-center justify-between">
        {[1, 2, 3, 4].map((step) => (
          <div key={step} className="flex items-center">
            <div
              className={`flex items-center justify-center w-10 h-10 rounded-full font-bold text-sm
              ${
                currentStep >= step
                  ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg"
                  : "bg-gray-200 text-gray-500"
              }`}>
              {currentStep > step ? <FaCheck /> : step}
            </div>
            {step < 4 && (
              <div
                className={`w-16 h-1 mx-2 rounded ${
                  currentStep > step
                    ? "bg-gradient-to-r from-purple-600 to-pink-600"
                    : "bg-gray-200"
                }`}
              />
            )}
          </div>
        ))}
      </div>
      <div className="flex justify-between mt-2 text-xs text-gray-500">
        <span>Select Seats</span>
        <span>Create Booking</span>
        <span>Payment</span>
        <span>Confirm</span>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
            <GiTicket className="w-8 h-8 text-purple-600 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
          </div>
          <p className="mt-4 text-gray-600 font-medium animate-pulse">
            Loading amazing event details...
          </p>
        </div>
      </div>
    );
  }

  if (error || !eventDetails) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md text-center">
          <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FaExclamationTriangle className="w-12 h-12 text-red-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Oops! Event Not Found
          </h2>
          <p className="text-gray-600 mb-6">
            {error || "The event you're looking for doesn't exist."}
          </p>
          <button
            onClick={() => window.history.back()}
            className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105">
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const dateObj = formatDate(eventDetails.date);
  const groupedSeats = groupSeatsBySection();

  return (
    <div className="min-h-screen bg-gray-50">
      {showConfetti && (
        <Confetti width={window.innerWidth} height={window.innerHeight} />
      )}
      <ToastContainer position="top-right" autoClose={3000} />

      {/* Navigation Bar */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <button
            onClick={() => window.history.back()}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <FaChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div className="flex gap-2">
            {isAuthenticated() && myReservedSeats.length > 0 && (
              <button
                onClick={() => setShowReservedSeatsModal(true)}
                className="relative p-2 hover:bg-yellow-100 rounded-full transition-colors text-yellow-600 animate-pulse">
                <FaClock className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 bg-yellow-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {myReservedSeats.length}
                </span>
              </button>
            )}
            <button
              onClick={() => setIsLiked(!isLiked)}
              className={`p-2 rounded-full transition-all ${isLiked ? "bg-red-50 text-red-500" : "hover:bg-gray-100 text-gray-600"}`}>
              <FaHeart className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`} />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-600">
              <FaShare className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative">
        <div className="relative h-[50vh] md:h-[60vh] overflow-hidden">
          <img
            src={
              eventDetails.images?.[activeImage] ||
              "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1200"
            }
            alt={eventDetails.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"></div>

          {eventDetails.images?.length > 1 && (
            <>
              <button
                onClick={() =>
                  setActiveImage((prev) =>
                    prev > 0 ? prev - 1 : eventDetails.images.length - 1,
                  )
                }
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all">
                <FaChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() =>
                  setActiveImage((prev) =>
                    prev < eventDetails.images.length - 1 ? prev + 1 : 0,
                  )
                }
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all">
                <FaChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            <span className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full text-sm font-semibold flex items-center gap-2 shadow-lg">
              <GiPartyPopper className="w-4 h-4" />
              {eventDetails.category?.charAt(0).toUpperCase() +
                eventDetails.category?.slice(1)}
            </span>
            {eventDetails.discount > 0 && (
              <span className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full text-sm font-semibold flex items-center gap-2 shadow-lg animate-pulse">
                <RiDiscountPercentFill className="w-4 h-4" />
                {eventDetails.discount}% OFF
              </span>
            )}
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 text-white">
            <div className="max-w-7xl mx-auto">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3 drop-shadow-lg">
                {eventDetails.title}
              </h1>
              {eventDetails.artist && (
                <p className="text-xl md:text-2xl text-gray-200 flex items-center gap-2 drop-shadow-lg">
                  <GiMicrophone className="w-6 h-6" />
                  Starring: {eventDetails.artist}
                  <MdVerified className="w-5 h-5 text-blue-400" />
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4">
          <div className="relative -mt-16 z-10">
            <div className="bg-white rounded-2xl shadow-xl p-4 md:p-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="bg-gradient-to-br from-purple-600 to-pink-600 text-white rounded-xl p-3 text-center min-w-[80px]">
                  <p className="text-2xl font-bold">{dateObj.date}</p>
                  <p className="text-sm uppercase tracking-wider">
                    {dateObj.month}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm flex items-center gap-1">
                    <BsFillCalendarCheckFill className="w-4 h-4" />
                    {dateObj.full}
                  </p>
                  <p className="text-gray-500 text-sm flex items-center gap-1 mt-1">
                    <IoTimeSharp className="w-4 h-4" />
                    {eventDetails.time}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) =>
                    i < eventDetails.rating ? (
                      <AiFillStar key={i} className="w-5 h-5 text-yellow-400" />
                    ) : (
                      <AiOutlineStar
                        key={i}
                        className="w-5 h-5 text-gray-300"
                      />
                    ),
                  )}
                </div>
                <span className="text-gray-600">
                  {eventDetails.rating}/5 Rating
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Booking Steps - Show when user has reserved seats */}
        {myReservedSeats.length > 0 && (
          <div className="mb-8 bg-white rounded-2xl shadow-sm p-6">
            <BookingSteps />
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-4 border-b mb-6 overflow-x-auto pb-1">
          <button
            onClick={() => setActiveTab("details")}
            className={`pb-3 px-1 font-semibold transition-all relative whitespace-nowrap ${
              activeTab === "details"
                ? "text-purple-600 border-b-2 border-purple-600"
                : "text-gray-500 hover:text-gray-700"
            }`}>
            Event Details
          </button>
          <button
            onClick={() => setActiveTab("seats")}
            className={`pb-3 px-1 font-semibold transition-all relative whitespace-nowrap ${
              activeTab === "seats"
                ? "text-purple-600 border-b-2 border-purple-600"
                : "text-gray-500 hover:text-gray-700"
            }`}>
            Seat Layout
          </button>
          <button
            onClick={() => setActiveTab("reviews")}
            className={`pb-3 px-1 font-semibold transition-all relative whitespace-nowrap ${
              activeTab === "reviews"
                ? "text-purple-600 border-b-2 border-purple-600"
                : "text-gray-500 hover:text-gray-700"
            }`}>
            Reviews
          </button>
          <button
            onClick={() => setActiveTab("bookings")}
            className={`pb-3 px-1 font-semibold transition-all relative whitespace-nowrap ${
              activeTab === "bookings"
                ? "text-purple-600 border-b-2 border-purple-600"
                : "text-gray-500 hover:text-gray-700"
            }`}>
            My Bookings
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {activeTab === "details" && (
              <>
                <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow">
                  <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                      <MdEvent className="w-5 h-5 text-purple-600" />
                    </div>
                    About This Event
                  </h2>
                  <p className="text-gray-700 leading-relaxed">
                    {eventDetails.description}
                  </p>
                </div>

                <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow">
                  <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                      <IoLocationSharp className="w-5 h-5 text-green-600" />
                    </div>
                    Venue Information
                  </h2>
                  <div className="bg-gray-50 rounded-xl p-4">
                    <div className="flex items-start gap-3">
                      <FaMapPin className="w-5 h-5 text-gray-400 mt-1" />
                      <div>
                        <p className="font-semibold text-lg">
                          {eventDetails.venue?.name}
                        </p>
                        <p className="text-gray-600">
                          {eventDetails.venue?.address},{" "}
                          {eventDetails.venue?.city},{eventDetails.venue?.state}
                          , {eventDetails.venue?.country}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow">
                  <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                      <FaUser className="w-5 h-5 text-blue-600" />
                    </div>
                    Organized By
                  </h2>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                      {eventDetails.organizer?.name?.charAt(0).toUpperCase() ||
                        "O"}
                    </div>
                    <div>
                      <p className="font-semibold text-lg">
                        {eventDetails.organizer?.name}
                      </p>
                      <p className="text-gray-600 flex items-center gap-1">
                        <FaEnvelope className="w-3 h-3" />{" "}
                        {eventDetails.organizer?.email}
                      </p>
                      <p className="text-gray-600 flex items-center gap-1">
                        <FaPhone className="w-3 h-3" />{" "}
                        {eventDetails.organizer?.phone}
                      </p>
                    </div>
                  </div>
                </div>
              </>
            )}

            {activeTab === "seats" && (
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                    <GiTicket className="w-5 h-5 text-purple-600" />
                  </div>
                  Seating Arrangement
                </h2>

                <div className="flex flex-wrap gap-4 mb-6 p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-gradient-to-br from-green-400 to-green-500 rounded-lg"></div>
                    <span className="text-sm">Available</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-gradient-to-br from-blue-400 to-blue-500 rounded-lg"></div>
                    <span className="text-sm">Selected</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-yellow-400 rounded-lg"></div>
                    <span className="text-sm">Reserved (by you)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-orange-400 rounded-lg"></div>
                    <span className="text-sm">Reserved (others)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-gray-300 rounded-lg"></div>
                    <span className="text-sm">Booked</span>
                  </div>
                </div>

                <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
                  {Object.entries(groupedSeats).map(([section, seats]) => {
                    const availableCount = seats.filter(
                      (s) => s.status === "available",
                    ).length;
                    const myReservedCount = seats.filter(
                      (s) =>
                        s.status === "reserved" &&
                        s.reservedBy === currentUser?.id,
                    ).length;
                    const otherReservedCount = seats.filter(
                      (s) =>
                        s.status === "reserved" &&
                        s.reservedBy !== currentUser?.id,
                    ).length;
                    const bookedCount = seats.filter(
                      (s) => s.status === "booked",
                    ).length;

                    return (
                      <div
                        key={section}
                        className="border rounded-xl p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                              {getSectionIcon(section)}
                            </div>
                            <div>
                              <h3 className="font-semibold">
                                Section {section}
                              </h3>
                              <div className="flex flex-wrap gap-2 text-xs">
                                <span className="text-green-600">
                                  {availableCount} available
                                </span>
                                {myReservedCount > 0 && (
                                  <span className="text-yellow-600 font-semibold">
                                    {myReservedCount} your reserved
                                  </span>
                                )}
                                {otherReservedCount > 0 && (
                                  <span className="text-orange-600">
                                    {otherReservedCount} reserved
                                  </span>
                                )}
                                <span className="text-gray-600">
                                  {bookedCount} booked
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-purple-600 flex items-center">
                              <FaRupeeSign className="w-3 h-3" />
                              {calculateDiscountedPrice(seats[0]?.price)}
                            </p>
                            <p className="text-xs text-gray-500">per seat</p>
                          </div>
                        </div>
                        <button
                          onClick={() => setShowSeatModal(true)}
                          className="w-full bg-purple-50 text-purple-600 py-2 rounded-lg font-medium hover:bg-purple-100 transition-colors">
                          Select Seats in Section {section}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <FaStar className="w-5 h-5 text-yellow-600" />
                  </div>
                  Reviews & Ratings
                </h2>

                <div className="flex items-center gap-6 p-4 bg-gray-50 rounded-xl mb-6">
                  <div className="text-center">
                    <p className="text-4xl font-bold text-purple-600">
                      {eventDetails.rating}
                    </p>
                    <p className="text-sm text-gray-500">out of 5</p>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <AiFillStar
                            key={i}
                            className={`w-4 h-4 ${i < eventDetails.rating ? "text-yellow-400" : "text-gray-300"}`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600">
                        Based on {eventDetails.totalBookings || 0} reviews
                      </span>
                    </div>
                    <p className="text-sm text-gray-500">
                      No reviews yet. Be the first to review!
                    </p>
                  </div>
                </div>

                <button className="w-full border-2 border-dashed border-gray-300 rounded-xl py-4 text-gray-500 hover:border-purple-300 hover:text-purple-600 transition-colors">
                  Write a Review
                </button>
              </div>
            )}

            {activeTab === "bookings" && (
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                    <FaTicketAlt className="w-4 h-4 text-white" />
                  </div>
                  My Bookings
                  {bookingList.length > 0 && (
                    <span className="ml-2 text-sm font-normal text-gray-500">
                      ({bookingList.length}{" "}
                      {bookingList.length === 1 ? "booking" : "bookings"})
                    </span>
                  )}
                </h2>

                {bookingList.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                      <FaHistory className="w-12 h-12 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">
                      No Bookings Yet
                    </h3>
                    <p className="text-gray-500 mb-6 max-w-sm mx-auto">
                      You haven't made any bookings. Discover amazing events and
                      book your first ticket now!
                    </p>
                    <button
                      onClick={() => setActiveTab("seats")}
                      className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition-all transform hover:scale-105">
                      Browse Events
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
                    {bookingList.map((booking) => {
                      const bookingDate = new Date(booking.bookingDate);
                      const eventDate = booking.event?.date
                        ? new Date(booking.event.date)
                        : null;

                      const formattedDate = eventDate?.toLocaleDateString(
                        "en-US",
                        {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        },
                      );

                      const getStatusStyle = (status) => {
                        switch (status?.toLowerCase()) {
                          case "confirmed":
                            return {
                              bg: "bg-green-50",
                              text: "text-green-600",
                              dot: "bg-green-500",
                            };
                          case "pending":
                            return {
                              bg: "bg-yellow-50",
                              text: "text-yellow-600",
                              dot: "bg-yellow-500",
                            };
                          case "cancelled":
                            return {
                              bg: "bg-red-50",
                              text: "text-red-600",
                              dot: "bg-red-500",
                            };
                          case "completed":
                            return {
                              bg: "bg-blue-50",
                              text: "text-blue-600",
                              dot: "bg-blue-500",
                            };
                          default:
                            return {
                              bg: "bg-gray-50",
                              text: "text-gray-600",
                              dot: "bg-gray-500",
                            };
                        }
                      };

                      const statusStyle = getStatusStyle(booking.status);

                      return (
                        <div
                          key={booking._id}
                          onClick={() => getBookingDetails(booking._id)}
                          className="bg-white border border-gray-100 rounded-xl p-4 hover:shadow-md transition-all cursor-pointer group relative overflow-hidden">
                          <div
                            className={`absolute left-0 top-0 bottom-0 w-1 ${statusStyle.bg}`}></div>

                          <div className="flex items-start gap-3">
                            <div className="relative">
                              <img
                                src={
                                  booking.event?.images?.[0] ||
                                  "https://via.placeholder.com/60x60?text=Event"
                                }
                                alt={booking.event?.title}
                                className="w-14 h-14 rounded-lg object-cover ring-2 ring-white shadow-sm"
                              />
                              <div
                                className={`absolute -top-1 -right-1 w-3 h-3 rounded-full ${statusStyle.dot} ring-2 ring-white`}></div>
                            </div>

                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <h3 className="font-semibold text-gray-800 text-sm mb-0.5 line-clamp-1 pr-16">
                                    {booking.event?.title}
                                  </h3>
                                  <div className="flex items-center gap-3 text-xs text-gray-500">
                                    <span className="flex items-center gap-1">
                                      <FaCalendarAlt className="w-3 h-3" />
                                      {formattedDate}
                                    </span>
                                    <span className="flex items-center gap-1">
                                      <FaClock className="w-3 h-3" />
                                      {booking.event?.time}
                                    </span>
                                  </div>
                                </div>

                                <div className="text-right">
                                  <p className="text-sm font-bold text-purple-600 flex items-center">
                                    <FaRupeeSign className="w-3 h-3" />
                                    {booking.totalAmount}
                                  </p>
                                </div>
                              </div>

                              <div className="flex items-center justify-between mt-2">
                                <div className="flex items-center gap-2 text-xs">
                                  <span className="flex items-center gap-1 text-gray-500">
                                    <IoLocationSharp className="w-3 h-3" />
                                    {booking.event?.venue?.city}
                                  </span>

                                  <div className="flex items-center gap-1">
                                    {booking.seats
                                      ?.slice(0, 2)
                                      .map((seat, idx) => (
                                        <span
                                          key={idx}
                                          className="px-1.5 py-0.5 bg-purple-50 text-purple-700 rounded text-[10px] font-medium">
                                          {seat.seatNumber}
                                        </span>
                                      ))}
                                    {booking.seats?.length > 2 && (
                                      <span className="px-1.5 py-0.5 bg-gray-100 text-gray-600 rounded text-[10px]">
                                        +{booking.seats.length - 2}
                                      </span>
                                    )}
                                  </div>
                                </div>

                                <span className="text-[10px] font-mono text-gray-400">
                                  #{booking.bookingReference?.slice(-8)}
                                </span>
                              </div>

                              <div className="mt-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    getBookingDetails(booking.id);
                                  }}
                                  className="flex-1 py-1.5 bg-purple-50 text-purple-600 rounded-lg text-xs font-medium hover:bg-purple-100 transition-colors flex items-center justify-center gap-1">
                                  <FaEye className="w-3 h-3" />
                                  View
                                </button>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    downloadReceipt(booking);
                                  }}
                                  className="flex-1 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-xs font-medium hover:bg-blue-100 transition-colors flex items-center justify-center gap-1">
                                  <FaDownload className="w-3 h-3" />
                                  PDF
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Column - Booking Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-20">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center text-white">
                  <FaTicketAlt className="w-5 h-5" />
                </div>
                Book Tickets
              </h2>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Starting from</span>
                  <div className="text-right">
                    {eventDetails.discount > 0 ? (
                      <>
                        <span className="text-gray-400 line-through text-sm flex items-center justify-end gap-1">
                          <FaRupeeSign className="w-3 h-3" />
                          {eventDetails.ticketPrice}
                        </span>
                        <span className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent flex items-center">
                          <FaRupeeSign className="w-5 h-5" />
                          {calculateDiscountedPrice(eventDetails.ticketPrice)}
                        </span>
                      </>
                    ) : (
                      <span className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent flex items-center">
                        <FaRupeeSign className="w-5 h-5" />
                        {eventDetails.ticketPrice}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600 flex items-center gap-1">
                    <FaTicketAlt className="w-4 h-4" />
                    Available Seats
                  </span>
                  <span className="font-bold text-purple-600">
                    {eventDetails.availableSeats}/{eventDetails.totalSeats}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-full h-3 transition-all"
                    style={{
                      width: `${(eventDetails.availableSeats / eventDetails.totalSeats) * 100}%`,
                    }}></div>
                </div>
              </div>

              {reservationTimer &&
                timeLeft > 0 &&
                myReservedSeats.length > 0 && (
                  <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-xl animate-pulse">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-yellow-700 flex items-center gap-1">
                        <RiTimerFill className="w-4 h-4" />
                        Time left to complete
                      </span>
                      <span
                        className={`font-mono font-bold ${timeLeft < 60 ? "text-red-600" : "text-yellow-600"}`}>
                        {formatTime(timeLeft)}
                      </span>
                    </div>
                    <div className="w-full bg-yellow-200 rounded-full h-1.5 mt-2">
                      <div
                        className="bg-yellow-500 rounded-full h-1.5 transition-all"
                        style={{ width: `${(timeLeft / 300) * 100}%` }}></div>
                    </div>
                  </div>
                )}

              {myReservedSeats.length > 0 && (
                <div className="mb-6 p-4 bg-gradient-to-br from-yellow-500 to-orange-500 text-white rounded-xl">
                  <p className="font-semibold mb-2 flex items-center gap-1">
                    <FaLock className="w-4 h-4" />
                    Your Reserved Seats ({myReservedSeats.length})
                  </p>
                  <div className="space-y-1 mb-2 max-h-32 overflow-y-auto">
                    {myReservedSeats.map((seat) => (
                      <div
                        key={seat._id}
                        className="flex justify-between text-sm text-white/90">
                        <span>
                          {seat.seatNumber} (Section {seat.section})
                        </span>
                        <span className="flex items-center">
                          <FaRupeeSign className="w-3 h-3" />
                          {calculateDiscountedPrice(seat.price)}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-white/20 mt-2 pt-2 flex justify-between font-bold">
                    <span>Total Amount</span>
                    <span className="flex items-center text-xl">
                      <FaRupeeSign className="w-4 h-4" />
                      {getTotalPrice(myReservedSeats)}
                    </span>
                  </div>
                  <div className="mt-3 flex gap-2">
                    <button
                      onClick={() => setShowReservedSeatsModal(true)}
                      className="flex-1 bg-white text-yellow-600 py-2 rounded-lg font-semibold text-sm hover:bg-yellow-50 transition-colors">
                      Manage Seats
                    </button>
                    <button
                      onClick={handleCancelAllReserved}
                      disabled={isProcessing}
                      className="flex-1 bg-red-500 text-white py-2 rounded-lg font-semibold text-sm hover:bg-red-600 transition-colors disabled:opacity-50">
                      Cancel All
                    </button>
                  </div>
                </div>
              )}

              {selectedSeats.length > 0 && (
                <div className="mb-6 p-4 bg-gradient-to-br from-purple-600 to-pink-600 text-white rounded-xl">
                  <p className="font-semibold mb-2 flex items-center gap-1">
                    <FaCheckCircle className="w-4 h-4" />
                    Selected Seats ({selectedSeats.length})
                  </p>
                  <div className="space-y-1 mb-2 max-h-32 overflow-y-auto">
                    {selectedSeats.map((seat) => (
                      <div
                        key={seat._id}
                        className="flex justify-between text-sm text-white/90">
                        <span>{seat.seatNumber}</span>
                        <span className="flex items-center">
                          <FaRupeeSign className="w-3 h-3" />
                          {calculateDiscountedPrice(seat.price)}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-white/20 mt-2 pt-2 flex justify-between font-bold">
                    <span>Total</span>
                    <span className="flex items-center text-xl">
                      <FaRupeeSign className="w-4 h-4" />
                      {getTotalPrice()}
                    </span>
                  </div>
                </div>
              )}

              {myReservedSeats.length === 0 && (
                <button
                  onClick={() => setShowSeatModal(true)}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-xl font-semibold text-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 mb-4">
                  <FaShoppingCart className="w-5 h-5" />
                  <span>Select Seats</span>
                </button>
              )}

              {currentStep === 2 && myReservedSeats.length > 0 && (
                <button
                  onClick={createBooking}
                  disabled={isProcessing}
                  className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-4 rounded-xl font-semibold text-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 mb-4 animate-pulse">
                  {isProcessing ? (
                    <>
                      <FaSpinner className="w-5 h-5 animate-spin" />
                      Creating Booking...
                    </>
                  ) : (
                    <>
                      <GiConfirmed className="w-5 h-5" />
                      Create Booking
                    </>
                  )}
                </button>
              )}

              <div className="grid grid-cols-2 gap-2 text-xs text-gray-500 mt-4">
                <div className="flex items-center gap-1">
                  <AiFillSafetyCertificate className="w-4 h-4 text-green-500" />
                  Secure Booking
                </div>
                <div className="flex items-center gap-1">
                  <FaRegClock className="w-4 h-4 text-blue-500" />5 min hold
                </div>
                <div className="flex items-center gap-1">
                  <FaShieldAlt className="w-4 h-4 text-purple-500" />
                  Instant Confirmation
                </div>
                <div className="flex items-center gap-1">
                  <FaInfoCircle className="w-4 h-4 text-orange-500" />
                  E-Ticket
                </div>
              </div>

              {!isAuthenticated() && (
                <div className="mt-4 p-3 bg-blue-50 rounded-xl">
                  <p className="text-sm text-blue-700 text-center">
                    Please{" "}
                    <button
                      onClick={() => navigate("/login")}
                      className="font-bold underline">
                      login
                    </button>{" "}
                    to book tickets
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Seat Selection Modal */}
      {showSeatModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-slideUp">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6 sticky top-0 bg-white pt-2 z-10">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center text-white">
                    <GiTicket className="w-5 h-5" />
                  </div>
                  Select Your Seats
                </h2>
                <button
                  onClick={() => setShowSeatModal(false)}
                  className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors">
                  <FaTimes className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              <div className="relative mb-8">
                <div className="h-2 bg-gradient-to-r from-gray-300 to-gray-400 rounded-full w-3/4 mx-auto"></div>
                <p className="text-center text-sm text-gray-500 mt-2">STAGE</p>
              </div>

              <div className="flex flex-wrap gap-4 mb-6 p-4 bg-gray-50 rounded-xl sticky top-16 bg-gray-50 z-10">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-gradient-to-br from-green-400 to-green-500 rounded-lg"></div>
                  <span className="text-sm">Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-gradient-to-br from-blue-400 to-blue-500 rounded-lg"></div>
                  <span className="text-sm">Selected</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-yellow-400 rounded-lg"></div>
                  <span className="text-sm">Your Reserved</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-orange-400 rounded-lg"></div>
                  <span className="text-sm">Others Reserved</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-gray-300 rounded-lg"></div>
                  <span className="text-sm">Booked</span>
                </div>
              </div>

              <div className="space-y-6 max-h-[400px] overflow-y-auto pr-2">
                {Object.entries(groupedSeats).map(([section, seats]) => (
                  <div
                    key={section}
                    className="border-2 rounded-xl p-4 hover:border-purple-200 transition-colors">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                          {getSectionIcon(section)}
                        </div>
                        <div>
                          <h3 className="font-semibold">Section {section}</h3>
                          <p className="text-xs text-gray-500">
                            ₹{calculateDiscountedPrice(seats[0]?.price)} per
                            seat
                          </p>
                        </div>
                      </div>
                      <span className="text-xs text-gray-500">
                        {seats.filter((s) => s.status === "available").length}{" "}
                        available
                      </span>
                    </div>
                    <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-2">
                      {seats.map((seat) => {
                        const isSelected = selectedSeats.some(
                          (s) => s._id === seat._id,
                        );
                        const isMyReserved =
                          seat.status === "reserved" &&
                          seat.reservedBy === currentUser?.id;
                        const isOtherReserved =
                          seat.status === "reserved" &&
                          seat.reservedBy !== currentUser?.id;
                        const isBooked = seat.status === "booked";
                        const isDisabled = isBooked || isOtherReserved;

                        let bgColor = "";
                        if (isBooked)
                          bgColor =
                            "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed";
                        else if (isOtherReserved)
                          bgColor =
                            "bg-orange-100 text-orange-700 border-orange-300 cursor-not-allowed";
                        else if (isMyReserved)
                          bgColor =
                            "bg-yellow-100 text-yellow-700 border-yellow-300";
                        else if (isSelected)
                          bgColor =
                            "bg-gradient-to-br from-blue-500 to-blue-600 text-white border-blue-600 shadow-md";
                        else
                          bgColor =
                            "bg-white hover:bg-purple-50 border-gray-300 hover:border-purple-400";

                        return (
                          <button
                            key={seat._id}
                            disabled={isDisabled}
                            onClick={() => toggleSeatSelection(seat)}
                            className={`
                              p-2 text-xs font-medium rounded-lg border-2 transition-all transform hover:scale-110
                              ${bgColor}
                              ${isDisabled ? "" : "cursor-pointer"}
                            `}
                            title={
                              isBooked
                                ? "Already booked"
                                : isOtherReserved
                                  ? "Reserved by someone else"
                                  : isMyReserved
                                    ? "Your reserved seat"
                                    : `Seat ${seat.seatNumber}`
                            }>
                            {seat.seatNumber}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t sticky bottom-0 bg-white pb-2">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <p className="text-gray-600">
                      Selected Seats:{" "}
                      <span className="font-bold text-purple-600">
                        {selectedSeats.length}
                      </span>
                    </p>
                    <p className="text-xl font-bold flex items-center">
                      Total: <FaRupeeSign className="w-4 h-4 ml-1" />
                      <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                        {getTotalPrice()}
                      </span>
                    </p>
                  </div>
                  <div className="flex gap-3 w-full sm:w-auto">
                    <button
                      onClick={() => setShowSeatModal(false)}
                      className="flex-1 sm:flex-none px-6 py-3 border-2 border-gray-300 rounded-xl hover:bg-gray-50 transition-colors font-medium">
                      Cancel
                    </button>
                    <button
                      onClick={handleSeatReservation}
                      disabled={selectedSeats.length === 0 || isProcessing}
                      className="flex-1 sm:flex-none px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed font-medium flex items-center justify-center gap-2">
                      {isProcessing ? (
                        <>
                          <FaSpinner className="w-4 h-4 animate-spin" />
                          Reserving...
                        </>
                      ) : (
                        <>
                          Reserve Seats
                          <FaLock className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-2 text-center">
                  <FaInfoCircle className="inline w-3 h-3 mr-1" />
                  Seats will be held for 5 minutes after reservation
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reserved Seats Management Modal */}
      {showReservedSeatsModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-slideUp">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6 sticky top-0 bg-white pt-2 z-10">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center text-white">
                    <FaClock className="w-5 h-5" />
                  </div>
                  Manage Your Reserved Seats
                </h2>
                <button
                  onClick={() => {
                    setShowReservedSeatsModal(false);
                    setSelectedReservedSeats([]);
                  }}
                  className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors">
                  <FaTimes className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              {reservationTimer && timeLeft > 0 && (
                <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
                  <div className="flex items-center justify-between">
                    <span className="text-yellow-700 flex items-center gap-1">
                      <RiTimerFill className="w-5 h-5" />
                      Time remaining
                    </span>
                    <span
                      className={`font-mono font-bold text-xl ${timeLeft < 60 ? "text-red-600 animate-pulse" : "text-yellow-600"}`}>
                      {formatTime(timeLeft)}
                    </span>
                  </div>
                  <div className="w-full bg-yellow-200 rounded-full h-2 mt-2">
                    <div
                      className="bg-yellow-500 rounded-full h-2 transition-all"
                      style={{ width: `${(timeLeft / 300) * 100}%` }}></div>
                  </div>
                </div>
              )}

              <div className="mb-6">
                <h3 className="font-semibold mb-3">Your Reserved Seats:</h3>
                <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2">
                  {myReservedSeats.map((seat) => {
                    const isSelected = selectedReservedSeats.some(
                      (s) => s._id === seat._id,
                    );
                    return (
                      <div
                        key={seat._id}
                        onClick={() => toggleReservedSeatSelection(seat)}
                        className={`
                          flex items-center justify-between p-3 border-2 rounded-xl cursor-pointer transition-all
                          ${
                            isSelected
                              ? "border-blue-500 bg-blue-50"
                              : "border-gray-200 hover:border-yellow-300 hover:bg-yellow-50"
                          }
                        `}>
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => {}}
                            className="w-4 h-4 text-blue-600"
                          />
                          <div>
                            <p className="font-semibold">
                              Seat {seat.seatNumber}
                            </p>
                            <p className="text-xs text-gray-500">
                              Section {seat.section}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold flex items-center text-purple-600">
                            <FaRupeeSign className="w-3 h-3" />
                            {calculateDiscountedPrice(seat.price)}
                          </p>
                          <p className="text-xs text-gray-500">
                            Reserved:{" "}
                            {new Date(seat.reservedAt).toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {selectedReservedSeats.length > 0 && (
                <div className="mb-6 p-4 bg-gradient-to-br from-purple-600 to-pink-600 text-white rounded-xl animate-pulse">
                  <p className="font-semibold mb-2">Selected for Booking:</p>
                  <div className="space-y-1 mb-2">
                    {selectedReservedSeats.map((seat) => (
                      <div
                        key={seat._id}
                        className="flex justify-between text-sm">
                        <span>{seat.seatNumber}</span>
                        <span>₹{calculateDiscountedPrice(seat.price)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-white/20 mt-2 pt-2 flex justify-between font-bold">
                    <span>Total Amount</span>
                    <span className="text-xl">
                      ₹{getTotalPrice(selectedReservedSeats)}
                    </span>
                  </div>
                </div>
              )}

              <div className="mb-6">
                <h3 className="font-semibold mb-3">Select Payment Method:</h3>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setPaymentMethod("razorpay")}
                    className={`p-3 border-2 rounded-xl flex items-center justify-center gap-2 transition-all ${
                      paymentMethod === "razorpay"
                        ? "border-purple-600 bg-purple-50 text-purple-600"
                        : "border-gray-200 hover:border-purple-300"
                    }`}>
                    <RiBankCardFill className="w-5 h-5" />
                    <span>Razorpay</span>
                  </button>
                  <button
                    onClick={() => setPaymentMethod("card")}
                    className={`p-3 border-2 rounded-xl flex items-center justify-center gap-2 transition-all ${
                      paymentMethod === "card"
                        ? "border-purple-600 bg-purple-50 text-purple-600"
                        : "border-gray-200 hover:border-purple-300"
                    }`}>
                    <FaCreditCard className="w-5 h-5" />
                    <span>Card</span>
                  </button>
                  <button
                    onClick={() => setPaymentMethod("upi")}
                    className={`p-3 border-2 rounded-xl flex items-center justify-center gap-2 transition-all ${
                      paymentMethod === "upi"
                        ? "border-purple-600 bg-purple-50 text-purple-600"
                        : "border-gray-200 hover:border-purple-300"
                    }`}>
                    <FaGooglePay className="w-5 h-5" />
                    <span>UPI</span>
                  </button>
                  <button
                    onClick={() => setPaymentMethod("wallet")}
                    className={`p-3 border-2 rounded-xl flex items-center justify-center gap-2 transition-all ${
                      paymentMethod === "wallet"
                        ? "border-purple-600 bg-purple-50 text-purple-600"
                        : "border-gray-200 hover:border-purple-300"
                    }`}>
                    <GiWallet className="w-5 h-5" />
                    <span>Wallet</span>
                  </button>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    // Set payment method before creating booking
                    createBooking();
                  }}
                  disabled={selectedReservedSeats.length === 0 || isProcessing}
                  className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2">
                  {isProcessing ? (
                    <>
                      <FaSpinner className="w-4 h-4 animate-spin" />
                      Creating...
                    </>
                  ) : (
                    <>
                      <GiConfirmed className="w-5 h-5" />
                      Create Booking
                    </>
                  )}
                </button>
                <button
                  onClick={handleCancelReservedSeats}
                  disabled={selectedReservedSeats.length === 0 || isProcessing}
                  className="flex-1 bg-red-500 text-white py-3 rounded-xl font-semibold hover:bg-red-600 transition-all disabled:opacity-50 flex items-center justify-center gap-2">
                  <FaTrash className="w-4 h-4" />
                  Cancel
                </button>
              </div>
              <button
                onClick={handleCancelAllReserved}
                disabled={isProcessing}
                className="w-full mt-3 bg-gray-100 text-gray-600 py-2 rounded-xl font-medium hover:bg-gray-200 transition-all disabled:opacity-50">
                Cancel All Reservations
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Payment Modal */}
      {showPaymentModal && tempBooking && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 animate-slideUp">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center text-white">
                  <GiCash className="w-5 h-5" />
                </div>
                Complete Payment
              </h2>
              <button
                onClick={() => {
                  setShowPaymentModal(false);
                }}
                className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors">
                <FaTimes className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 mb-6">
              <p className="text-sm text-gray-600 mb-2">Booking Summary</p>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Event:</span>
                  <span className="font-semibold">{eventDetails.title}</span>
                </div>
                <div className="flex justify-between">
                  <span>Seats:</span>
                  <span className="font-semibold">
                    {tempBooking.seats?.length ||
                      selectedReservedSeats.length ||
                      myReservedSeats.length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Payment Method:</span>
                  <span className="font-semibold uppercase">
                    {paymentMethod}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Total Amount:</span>
                  <span className="font-bold text-xl text-purple-600">
                    ₹
                    {tempBooking.totalAmount ||
                      getTotalPrice(selectedReservedSeats) ||
                      getTotalPrice(myReservedSeats)}
                  </span>
                </div>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold mb-3">Select Payment Method:</h3>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setPaymentMethod("razorpay")}
                  className={`p-3 border-2 rounded-xl flex items-center justify-center gap-2 transition-all ${
                    paymentMethod === "razorpay"
                      ? "border-purple-600 bg-purple-50 text-purple-600"
                      : "border-gray-200 hover:border-purple-300"
                  }`}>
                  <RiBankCardFill className="w-5 h-5" />
                  <span>Razorpay</span>
                </button>
                <button
                  onClick={() => setPaymentMethod("card")}
                  className={`p-3 border-2 rounded-xl flex items-center justify-center gap-2 transition-all ${
                    paymentMethod === "card"
                      ? "border-purple-600 bg-purple-50 text-purple-600"
                      : "border-gray-200 hover:border-purple-300"
                  }`}>
                  <FaCreditCard className="w-5 h-5" />
                  <span>Card</span>
                </button>
                <button
                  onClick={() => setPaymentMethod("upi")}
                  className={`p-3 border-2 rounded-xl flex items-center justify-center gap-2 transition-all ${
                    paymentMethod === "upi"
                      ? "border-purple-600 bg-purple-50 text-purple-600"
                      : "border-gray-200 hover:border-purple-300"
                  }`}>
                  <FaGooglePay className="w-5 h-5" />
                  <span>UPI</span>
                </button>
                <button
                  onClick={() => setPaymentMethod("wallet")}
                  className={`p-3 border-2 rounded-xl flex items-center justify-center gap-2 transition-all ${
                    paymentMethod === "wallet"
                      ? "border-purple-600 bg-purple-50 text-purple-600"
                      : "border-gray-200 hover:border-purple-300"
                  }`}>
                  <GiWallet className="w-5 h-5" />
                  <span>Wallet</span>
                </button>
              </div>
            </div>

            <button
              onClick={() => {
                if (paymentMethod === "razorpay") {
                  initializeRazorpayPayment();
                } else {
                  toast.info(
                    `${paymentMethod} payment coming soon! Using Razorpay.`,
                  );
                  setPaymentMethod("razorpay");
                  setTimeout(() => initializeRazorpayPayment(), 500);
                }
              }}
              disabled={isProcessing}
              className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 rounded-xl font-semibold text-lg hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2">
              {isProcessing ? (
                <>
                  <FaSpinner className="w-5 h-5 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <GiCash className="w-5 h-5" />
                  Pay ₹
                  {tempBooking.totalAmount ||
                    getTotalPrice(selectedReservedSeats) ||
                    getTotalPrice(myReservedSeats)}
                </>
              )}
            </button>

            <p className="text-xs text-gray-500 text-center mt-4">
              <FaLock className="inline w-3 h-3 mr-1" />
              Your payment information is secure and encrypted
            </p>
          </div>
        </div>
      )}

      {/* Booking Confirmation Modal */}
      {showConfirmation && selectedBooking && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 animate-slideUp">
            <div className="text-center">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                <FaCheckCircle className="w-12 h-12 text-green-500" />
              </div>
              <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                Booking Confirmed!
              </h2>
              <p className="text-gray-600 mb-6">
                Your tickets have been booked successfully. 🎉
              </p>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 mb-4 text-left">
                <p className="font-semibold mb-2 flex items-center gap-2">
                  <FaTicketAlt className="text-purple-600" />
                  Booking Details:
                </p>
                <div className="space-y-2 text-sm">
                  <p className="flex justify-between">
                    <span className="text-gray-600">Event:</span>
                    <span className="font-semibold">{eventDetails.title}</span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-gray-600">Date:</span>
                    <span>{dateObj.full}</span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-gray-600">Time:</span>
                    <span>{eventDetails.time}</span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-gray-600">Venue:</span>
                    <span>{eventDetails.venue?.name}</span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-gray-600">Seats:</span>
                    <span className="font-bold text-purple-600">
                      {selectedBooking.seats
                        ?.map((s) => s.seatNumber)
                        .join(", ")}
                    </span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-gray-600">Total:</span>
                    <span className="font-bold text-xl text-green-600">
                      ₹{selectedBooking.totalAmount}
                    </span>
                  </p>
                  <p className="flex justify-between text-xs">
                    <span className="text-gray-500">Booking ID:</span>
                    <span className="text-gray-700">
                      {selectedBooking.bookingReference}
                    </span>
                  </p>
                  <p className="flex justify-between text-xs">
                    <span className="text-gray-500">Payment ID:</span>
                    <span className="text-gray-700">
                      {selectedBooking.paymentId}
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setShowConfirmation(false);
                    setActiveTab("bookings");
                    setCurrentStep(1);
                  }}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all">
                  View My Tickets
                </button>
                <button
                  onClick={() => {
                    downloadReceipt(selectedBooking);
                  }}
                  className="flex-1 bg-gray-100 text-gray-600 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all flex items-center justify-center gap-2">
                  <FaDownload />
                  Download
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Ticket View Modal */}
      {showTicketModal && selectedBooking && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-slideUp">
            <div className="p-6" ref={ticketRef}>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center text-white">
                    <FaTicketAlt className="w-5 h-5" />
                  </div>
                  Booking Details
                </h2>
                <button
                  onClick={() => setShowTicketModal(false)}
                  className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors">
                  <FaTimes className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              {/* Ticket Header with Status */}
              <div className="bg-gradient-to-br from-purple-600 to-pink-600 text-white rounded-t-2xl p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">
                      {selectedBooking.event?.title}
                    </h3>
                    <p className="text-purple-100 flex items-center gap-2">
                      <FaTicketAlt className="w-4 h-4" />
                      Booking Reference: {selectedBooking.bookingReference}
                    </p>
                  </div>
                  <span
                    className={`px-4 py-2 rounded-full text-sm font-semibold ${
                      selectedBooking.status === "confirmed"
                        ? "bg-green-500"
                        : selectedBooking.status === "pending"
                          ? "bg-yellow-500"
                          : selectedBooking.status === "cancelled"
                            ? "bg-red-500"
                            : "bg-blue-500"
                    }`}>
                    {selectedBooking.status?.toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Ticket Body */}
              <div className="border-x-2 border-b-2 border-gray-200 rounded-b-2xl p-6">
                {/* Event Details Grid */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-purple-50 p-3 rounded-xl">
                    <p className="text-xs text-gray-500 mb-1">Event Date</p>
                    <p className="font-semibold flex items-center gap-1">
                      <FaCalendarAlt className="w-4 h-4 text-purple-600" />
                      {new Date(selectedBooking.event?.date).toLocaleDateString(
                        "en-US",
                        {
                          weekday: "short",
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        },
                      )}
                    </p>
                  </div>
                  <div className="bg-purple-50 p-3 rounded-xl">
                    <p className="text-xs text-gray-500 mb-1">Event Time</p>
                    <p className="font-semibold flex items-center gap-1">
                      <FaClock className="w-4 h-4 text-purple-600" />
                      {selectedBooking.event?.time}
                    </p>
                  </div>
                  <div className="col-span-2 bg-purple-50 p-3 rounded-xl">
                    <p className="text-xs text-gray-500 mb-1">Venue</p>
                    <p className="font-semibold">
                      {selectedBooking.event?.venue?.name}
                    </p>
                    <p className="text-sm text-gray-600">
                      {selectedBooking.event?.venue?.address},{" "}
                      {selectedBooking.event?.venue?.city},
                      {selectedBooking.event?.venue?.state},{" "}
                      {selectedBooking.event?.venue?.country}
                    </p>
                  </div>
                </div>

                {/* User Information */}
                <div className="mb-6">
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <FaUser className="text-purple-600" />
                    Ticket Holder Information
                  </h3>
                  <div className="bg-gray-50 rounded-xl p-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-gray-500">Name</p>
                        <p className="font-medium">
                          {selectedBooking.user?.name}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Email</p>
                        <p className="font-medium">
                          {selectedBooking.user?.email}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Phone</p>
                        <p className="font-medium">
                          {selectedBooking.user?.phone}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Booking Date</p>
                        <p className="font-medium">
                          {new Date(
                            selectedBooking.bookingDate,
                          ).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Seats Details */}
                <div className="mb-6">
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <FaChair className="text-purple-600" />
                    Seats ({selectedBooking.seats?.length})
                  </h3>
                  <div className="bg-gray-50 rounded-xl p-4">
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {selectedBooking.seats?.map((seat, idx) => (
                        <div
                          key={idx}
                          className="bg-white p-3 rounded-lg border border-gray-200">
                          <p className="text-xs text-gray-500">Seat Number</p>
                          <p className="font-bold text-purple-600">
                            {seat.seatNumber}
                          </p>
                          <div className="flex justify-between items-center mt-1">
                            <span className="text-xs text-gray-500">
                              {seat.row}
                            </span>
                            <span className="text-sm font-semibold">
                              ₹{seat.price}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Payment Summary */}
                <div className="border-t-2 border-dashed border-gray-200 pt-4 mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-semibold">
                      ₹{selectedBooking.totalAmount}
                    </span>
                  </div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-600">Payment Status</span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        selectedBooking.paymentStatus === "completed"
                          ? "bg-green-100 text-green-600"
                          : selectedBooking.paymentStatus === "pending"
                            ? "bg-yellow-100 text-yellow-600"
                            : "bg-red-100 text-red-600"
                      }`}>
                      {selectedBooking.paymentStatus?.toUpperCase()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-lg font-bold">
                    <span>Total Amount</span>
                    <span className="text-purple-600">
                      ₹{selectedBooking.totalAmount}
                    </span>
                  </div>
                </div>

                {/* QR Code */}
                <div className="border-t-2 border-dashed border-gray-200 pt-4">
                  <div className="flex justify-center">
                    <div className="bg-white p-4 rounded-xl shadow-lg">
                      <BsQrCodeScan className="w-40 h-40 text-gray-700" />
                    </div>
                  </div>
                  <p className="text-center text-xs text-gray-500 mt-3">
                    Scan this QR code at the venue entrance for verification
                  </p>
                </div>

                {/* Terms */}
                <div className="mt-4 text-xs text-gray-400 text-center">
                  <p>
                    This ticket is valid only for {selectedBooking.event?.title}{" "}
                    on{" "}
                    {new Date(selectedBooking.event?.date).toLocaleDateString()}
                  </p>
                  <p>Please carry a valid ID proof along with this ticket</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => downloadReceipt(selectedBooking)}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2">
                  <FaDownload />
                  Download Ticket
                </button>
                <button
                  onClick={() => {
                    const ticketData = {
                      bookingReference: selectedBooking.bookingReference,
                      event: selectedBooking.event?.title,
                      date: new Date(
                        selectedBooking.event?.date,
                      ).toLocaleDateString(),
                      time: selectedBooking.event?.time,
                      venue: selectedBooking.event?.venue?.name,
                      seats: selectedBooking.seats
                        ?.map((s) => s.seatNumber)
                        .join(", "),
                      totalAmount: selectedBooking.totalAmount,
                    };
                    navigator.clipboard.writeText(
                      JSON.stringify(ticketData, null, 2),
                    );
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                    toast.success("Ticket details copied!");
                  }}
                  className="flex-1 bg-gray-100 text-gray-600 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all flex items-center justify-center gap-2">
                  {copied ? <FaCheck /> : <FaCopy />}
                  {copied ? "Copied!" : "Copy Details"}
                </button>
              </div>
              <button
                onClick={() => window.print()}
                className="w-full mt-3 bg-blue-50 text-blue-600 py-3 rounded-xl font-semibold hover:bg-blue-100 transition-all flex items-center justify-center gap-2">
                <FaPrint />
                Print Ticket
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventDetails;
