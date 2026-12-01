/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  ArrowRight,
  CheckCircle2,
  Zap,
  Star,
  ChevronRight,
  Award,
  BookOpen,
  Cpu,
  Bot,
  Wrench,
  GraduationCap,
  X,
  ExternalLink
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SectionHeader from '../components/SectionHeader';

/* ────────────────────────── helpers ────────────────────────── */
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

const AnimatedCounter = ({ value, suffix = '', label }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const end = parseInt(value.replace(/,/g, ''));
    const duration = 2000;
    let startTime = null;
    let rafId = 0;

    const tick = (now) => {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      setCount(Math.floor(easeOutCubic(progress) * end));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setCount(end);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="text-center p-6 glass-panel rounded-2xl border border-border-color/50 relative overflow-hidden group hover:border-primary-accent transition-colors"
    >
      <div className="absolute inset-0 bg-primary-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="text-5xl font-black font-poppins text-primary-text mb-2 text-glow group-hover:text-primary-accent transition-colors duration-300">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-secondary-text font-medium uppercase tracking-widest text-sm">{label}</div>
    </motion.div>
  );
};

/* ────────────────────────── countdown ────────────────────────── */
const useCountdown = (targetDate) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calc = () => {
      const diff = new Date(targetDate) - new Date();
      if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      return {
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60)
      };
    };
    setTimeLeft(calc());
    const id = setInterval(() => setTimeLeft(calc()), 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  return timeLeft;
};

const CountdownUnit = ({ value, label }) => (
  <div className="flex flex-col items-center">
    <span className="text-2xl md:text-3xl font-black font-poppins text-primary-accent tabular-nums">
      {String(value).padStart(2, '0')}
    </span>
    <span className="text-[10px] uppercase tracking-widest text-secondary-text mt-1">{label}</span>
  </div>
);

/* ────────────────────────── data ────────────────────────── */
const upcomingWorkshops = [
  {
    id: 1,
    title: 'IoT & Smart Home Automation',
    description: 'Build your own smart home system using ESP32, sensors, and cloud connectivity. Learn to control devices remotely and create intelligent automations.',
    date: '2026-09-15',
    time: '10:00 AM - 4:00 PM',
    location: 'GSFC University, Vadodara',
    seats: 30,
    seatsLeft: 12,
    price: '₹1,499',
    level: 'Intermediate',
    icon: Cpu,
    topics: ['ESP32 Programming', 'Sensor Integration', 'Cloud Dashboard', 'Home Automation'],
    highlight: true,
  },
  {
    id: 2,
    title: 'Robotics for Beginners',
    description: 'Your first step into the world of robotics. Build a line-following robot from scratch and understand the fundamentals of motors, sensors, and control systems.',
    date: '2026-09-28',
    time: '9:00 AM - 3:00 PM',
    location: 'Kanha Capital, Alkapuri, Vadodara',
    seats: 25,
    seatsLeft: 8,
    price: '₹999',
    level: 'Beginner',
    icon: Bot,
    topics: ['Arduino Basics', 'Motor Control', 'IR Sensors', 'Line Following Algorithm'],
    highlight: false,
  },
  {
    id: 3,
    title: 'AI-Powered Computer Vision',
    description: 'Dive into computer vision with Python and OpenCV. Build real-time object detection systems and learn the basics of machine learning for vision tasks.',
    date: '2026-10-12',
    time: '10:00 AM - 5:00 PM',
    location: 'Online (Zoom)',
    seats: 50,
    seatsLeft: 31,
    price: '₹1,299',
    level: 'Advanced',
    icon: BookOpen,
    topics: ['Python & OpenCV', 'Object Detection', 'Image Processing', 'ML Basics'],
    highlight: false,
  }
];

const pastWorkshops = [
  {
    id: 1,
    title: 'Drone Building Workshop',
    date: 'July 2026',
    attendees: 35,
    location: 'GSFC University',
    description: 'Students built fully functional quadcopter drones from scratch, learning about aerodynamics, flight controllers, and remote control systems.',
    image: '/neurorob_office.jpeg',
    rating: 4.9,
  },
  {
    id: 2,
    title: 'PCB Design Masterclass',
    date: 'June 2026',
    attendees: 28,
    location: 'Kanha Capital, Vadodara',
    description: 'Hands-on PCB design workshop covering schematic creation, layout design, and soldering techniques for custom circuit boards.',
    image: '/office 2.jpeg',
    rating: 4.8,
  },
  {
    id: 3,
    title: '3D Printing & Prototyping',
    date: 'May 2026',
    attendees: 42,
    location: 'GSFC University',
    description: 'Introduction to 3D printing, CAD modeling with Fusion 360, and rapid prototyping techniques for product development.',
    image: '/neurorob_office.jpeg',
    rating: 4.7,
  },
  {
    id: 4,
    title: 'Arduino Bootcamp',
    date: 'April 2026',
    attendees: 50,
    location: 'Online',
    description: 'Intensive 2-day bootcamp covering everything from basic GPIO control to advanced interrupt handling and serial communication.',
    image: '/office 2.jpeg',
    rating: 4.9,
  }
];

const stats = [
  { value: '50', suffix: '+', label: 'Workshops Held' },
  { value: '1500', suffix: '+', label: 'Students Trained' },
  { value: '98', suffix: '%', label: 'Satisfaction Rate' },
  { value: '25', suffix: '+', label: 'Industry Partners' }
];

/* ────────────────────── Workshop Card ────────────────────── */
const WorkshopCard = ({ workshop, index, onSelect }) => {
  const { days, hours, minutes, seconds } = useCountdown(workshop.date);
  const Icon = workshop.icon;
  const seatPercentage = ((workshop.seats - workshop.seatsLeft) / workshop.seats) * 100;

  const levelColor = {
    Beginner: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/30',
    Intermediate: 'text-amber-400 bg-amber-400/10 border-amber-400/30',
    Advanced: 'text-rose-400 bg-rose-400/10 border-rose-400/30'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, type: 'spring', stiffness: 100, delay: index * 0.12 }}
      className={`relative glass-panel rounded-2xl border overflow-hidden group transition-all duration-500 hover:shadow-[0_0_40px_rgba(255,122,0,0.12)] cursor-pointer ${
        workshop.highlight
          ? 'border-primary-accent/50 shadow-[0_0_25px_rgba(255,122,0,0.08)]'
          : 'border-border-color/50 hover:border-primary-accent/40'
      }`}
      onClick={() => onSelect(workshop)}
    >
      {/* Featured badge */}
      {workshop.highlight && (
        <div className="absolute top-4 right-4 z-10">
          <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-primary-accent text-primary-bg rounded-full shadow-[0_0_15px_rgba(255,122,0,0.4)]">
            ⚡ Featured
          </span>
        </div>
      )}

      {/* Top gradient bar */}
      <div className={`h-1 w-full ${workshop.highlight ? 'bg-gradient-to-r from-primary-accent via-hover-accent to-primary-accent' : 'bg-gradient-to-r from-transparent via-border-color to-transparent'}`} />

      <div className="p-6 md:p-8">
        {/* Icon + Level */}
        <div className="flex items-center justify-between mb-5">
          <div className="w-14 h-14 rounded-2xl bg-secondary-bg/80 flex items-center justify-center group-hover:bg-primary-accent transition-colors duration-300 group-hover:shadow-[0_0_20px_rgba(255,122,0,0.4)]">
            <Icon className="w-7 h-7 text-primary-accent group-hover:text-primary-bg transition-colors duration-300" />
          </div>
          <span className={`px-3 py-1 text-xs font-bold rounded-full border ${levelColor[workshop.level]}`}>
            {workshop.level}
          </span>
        </div>

        {/* Title + Desc */}
        <h3 className="text-xl md:text-2xl font-bold font-poppins text-primary-text mb-3 group-hover:text-primary-accent transition-colors duration-300">
          {workshop.title}
        </h3>
        <p className="text-secondary-text text-sm leading-relaxed mb-5 line-clamp-2">
          {workshop.description}
        </p>

        {/* Meta info */}
        <div className="space-y-2 mb-6">
          <div className="flex items-center gap-2 text-sm text-secondary-text">
            <Calendar className="w-4 h-4 text-primary-accent shrink-0" />
            <span>{new Date(workshop.date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-secondary-text">
            <Clock className="w-4 h-4 text-primary-accent shrink-0" />
            <span>{workshop.time}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-secondary-text">
            <MapPin className="w-4 h-4 text-primary-accent shrink-0" />
            <span>{workshop.location}</span>
          </div>
        </div>

        {/* Topics */}
        <div className="flex flex-wrap gap-2 mb-6">
          {workshop.topics.map((topic, i) => (
            <span
              key={i}
              className="px-2.5 py-1 text-[11px] font-medium bg-secondary-bg/80 text-secondary-text rounded-lg border border-border-color/50"
            >
              {topic}
            </span>
          ))}
        </div>

        {/* Seats progress */}
        <div className="mb-6">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="text-secondary-text flex items-center gap-1">
              <Users className="w-3.5 h-3.5" />
              {workshop.seatsLeft} seats left
            </span>
            <span className="text-secondary-text">{workshop.seats - workshop.seatsLeft}/{workshop.seats} enrolled</span>
          </div>
          <div className="w-full h-1.5 bg-secondary-bg rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${seatPercentage}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
              className={`h-full rounded-full ${seatPercentage > 80 ? 'bg-rose-500' : seatPercentage > 50 ? 'bg-amber-500' : 'bg-primary-accent'}`}
            />
          </div>
        </div>

        {/* Countdown */}
        <div className="glass-panel rounded-xl p-4 border border-border-color/30 mb-6">
          <p className="text-[10px] uppercase tracking-widest text-secondary-text text-center mb-3">Starts In</p>
          <div className="flex items-center justify-center gap-4">
            <CountdownUnit value={days} label="Days" />
            <span className="text-primary-accent text-xl font-bold mt-[-12px]">:</span>
            <CountdownUnit value={hours} label="Hrs" />
            <span className="text-primary-accent text-xl font-bold mt-[-12px]">:</span>
            <CountdownUnit value={minutes} label="Min" />
            <span className="text-primary-accent text-xl font-bold mt-[-12px]">:</span>
            <CountdownUnit value={seconds} label="Sec" />
          </div>
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-black font-poppins text-primary-accent">{workshop.price}</span>
            <span className="text-xs text-secondary-text ml-1">/ person</span>
          </div>
          <button className="flex items-center gap-2 bg-primary-accent hover:bg-hover-accent text-primary-bg font-bold py-2.5 px-5 rounded-xl transition-all duration-300 shadow-[0_0_15px_rgba(255,122,0,0.3)] hover:shadow-[0_0_25px_rgba(255,122,0,0.5)] text-sm group/btn">
            Register Now
            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

/* ─────────────────── Past Workshop Card ─────────────────── */
const PastWorkshopCard = ({ workshop, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    className="glass-panel rounded-2xl border border-border-color/50 overflow-hidden group hover:border-primary-accent/40 transition-all duration-500"
  >
    {/* Image */}
    <div className="relative h-48 overflow-hidden">
      <div className="absolute inset-0 bg-primary-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 pointer-events-none mix-blend-overlay" />
      <img
        src={workshop.image}
        alt={workshop.title}
        loading="lazy"
        className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
      />
      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent z-10" />
      {/* Rating badge */}
      <div className="absolute bottom-3 left-3 z-20 flex items-center gap-1 bg-[#0a0a0a]/80 backdrop-blur-sm px-2.5 py-1 rounded-lg border border-border-color/50">
        <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
        <span className="text-xs font-bold text-white">{workshop.rating}</span>
      </div>
    </div>

    <div className="p-5">
      <h4 className="text-lg font-bold font-poppins text-primary-text mb-2 group-hover:text-primary-accent transition-colors duration-300">
        {workshop.title}
      </h4>
      <p className="text-secondary-text text-sm leading-relaxed mb-4 line-clamp-2">
        {workshop.description}
      </p>
      <div className="flex items-center justify-between text-xs text-secondary-text">
        <div className="flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5 text-primary-accent" />
          <span>{workshop.date}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Users className="w-3.5 h-3.5 text-primary-accent" />
          <span>{workshop.attendees} attended</span>
        </div>
      </div>
    </div>
  </motion.div>
);

/* ─────────────────── Detail Modal ─────────────────── */
const WorkshopModal = ({ workshop, onClose }) => {
  const { days, hours, minutes, seconds } = useCountdown(workshop?.date ?? new Date().toISOString());

  if (!workshop) return null;
  const Icon = workshop.icon;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        onClick={onClose}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#111111] border border-border-color rounded-2xl shadow-2xl z-10"
        >
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-secondary-bg border border-border-color flex items-center justify-center text-secondary-text hover:text-white hover:border-primary-accent transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Header */}
          <div className="p-6 md:p-8 border-b border-border-color/50">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-primary-accent/10 flex items-center justify-center border border-primary-accent/30">
                <Icon className="w-7 h-7 text-primary-accent" />
              </div>
              <div>
                <h2 className="text-2xl font-bold font-poppins text-primary-text">{workshop.title}</h2>
                <span className="text-xs font-bold text-primary-accent uppercase tracking-widest">{workshop.level} Level</span>
              </div>
            </div>
            <p className="text-secondary-text leading-relaxed">{workshop.description}</p>
          </div>

          {/* Body */}
          <div className="p-6 md:p-8 space-y-6">
            {/* Countdown */}
            <div className="glass-panel rounded-xl p-5 border border-border-color/30 text-center">
              <p className="text-xs uppercase tracking-widest text-secondary-text mb-3">Workshop Starts In</p>
              <div className="flex items-center justify-center gap-5">
                <CountdownUnit value={days} label="Days" />
                <span className="text-primary-accent text-xl font-bold mt-[-12px]">:</span>
                <CountdownUnit value={hours} label="Hours" />
                <span className="text-primary-accent text-xl font-bold mt-[-12px]">:</span>
                <CountdownUnit value={minutes} label="Minutes" />
                <span className="text-primary-accent text-xl font-bold mt-[-12px]">:</span>
                <CountdownUnit value={seconds} label="Seconds" />
              </div>
            </div>

            {/* Details grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-panel p-4 rounded-xl border border-border-color/30">
                <div className="flex items-center gap-2 text-sm text-secondary-text mb-1">
                  <Calendar className="w-4 h-4 text-primary-accent" /> Date
                </div>
                <p className="text-white font-medium text-sm">
                  {new Date(workshop.date).toLocaleDateString('en-IN', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}
                </p>
              </div>
              <div className="glass-panel p-4 rounded-xl border border-border-color/30">
                <div className="flex items-center gap-2 text-sm text-secondary-text mb-1">
                  <Clock className="w-4 h-4 text-primary-accent" /> Time
                </div>
                <p className="text-white font-medium text-sm">{workshop.time}</p>
              </div>
              <div className="glass-panel p-4 rounded-xl border border-border-color/30">
                <div className="flex items-center gap-2 text-sm text-secondary-text mb-1">
                  <MapPin className="w-4 h-4 text-primary-accent" /> Venue
                </div>
                <p className="text-white font-medium text-sm">{workshop.location}</p>
              </div>
              <div className="glass-panel p-4 rounded-xl border border-border-color/30">
                <div className="flex items-center gap-2 text-sm text-secondary-text mb-1">
                  <Users className="w-4 h-4 text-primary-accent" /> Seats
                </div>
                <p className="text-white font-medium text-sm">{workshop.seatsLeft} of {workshop.seats} remaining</p>
              </div>
            </div>

            {/* Topics */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest text-primary-text mb-3">What You&apos;ll Learn</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {workshop.topics.map((topic, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-secondary-text">
                    <CheckCircle2 className="w-4 h-4 text-primary-accent shrink-0" />
                    <span>{topic}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Includes */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest text-primary-text mb-3">Workshop Includes</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {['Kit & Materials', 'Certificate of Completion', 'Lunch & Refreshments', 'Lifetime Community Access'].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-secondary-text">
                    <Zap className="w-4 h-4 text-primary-accent shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Price + Register */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-border-color/50">
              <div>
                <span className="text-3xl font-black font-poppins text-primary-accent">{workshop.price}</span>
                <span className="text-sm text-secondary-text ml-2">per person (incl. materials)</span>
              </div>
              <button className="flex items-center gap-2 bg-primary-accent hover:bg-hover-accent text-primary-bg font-bold py-3 px-8 rounded-xl transition-all duration-300 shadow-[0_0_15px_rgba(255,122,0,0.3)] hover:shadow-[0_0_25px_rgba(255,122,0,0.5)] text-base">
                Register Now
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

/* ═══════════════════════ MAIN PAGE ═══════════════════════ */
const Workshops = () => {
  const [selectedWorkshop, setSelectedWorkshop] = useState(null);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedWorkshop) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [selectedWorkshop]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-[#f37021]/30 overflow-x-hidden flex flex-col">
      <Navbar />

      {/* ──────────── Animated background ──────────── */}
      <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 80, 0], y: [0, -40, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-[15%] -right-[10%] w-[45%] h-[45%] bg-primary-accent/5 rounded-full blur-[140px]"
        />
        <motion.div
          animate={{ x: [0, -60, 0], y: [0, 60, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
          className="absolute top-[50%] -left-[10%] w-[50%] h-[50%] bg-secondary-accent/5 rounded-full blur-[140px]"
        />
      </div>

      {/* ──────────── Hero Section ──────────── */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 overflow-hidden flex-shrink-0">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.35, 0.15] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#f37021]/8 rounded-full blur-[150px] pointer-events-none z-0"
        />

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-accent/10 border border-primary-accent/30 text-primary-accent text-sm font-medium mb-6"
            >
              <GraduationCap className="w-4 h-4" />
              Learn · Build · Innovate
            </motion.div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-orbitron tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-200 to-gray-500 mb-5">
              Our <span className="text-primary-accent text-glow">Workshops</span>
            </h1>
            <p className="text-lg md:text-xl text-secondary-text max-w-3xl mx-auto font-poppins leading-relaxed">
              Hands-on workshops designed to ignite your passion for robotics, AI, and electronics. 
              Learn from industry experts, build real projects, and earn certifications.
            </p>

            {/* Quick stats ribbon */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex flex-wrap items-center justify-center gap-6 md:gap-10 mt-10"
            >
              {[
                { icon: Award, text: 'Certified Programs' },
                { icon: Wrench, text: 'Hands-On Kits Included' },
                { icon: Users, text: 'Small Batch Sizes' }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-secondary-text text-sm">
                  <item.icon className="w-4 h-4 text-primary-accent" />
                  <span>{item.text}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ──────────── Upcoming Workshops ──────────── */}
      <section className="py-24 relative">
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 max-w-md h-px bg-gradient-to-r from-transparent via-border-color to-transparent"
        />
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <SectionHeader title="Upcoming Workshops" className="mb-0" />
              <p className="text-secondary-text mt-2 max-w-xl">Register now to secure your spot. Seats are limited!</p>
            </div>
            <div className="flex items-center gap-2 text-primary-accent text-sm font-bold">
              <Zap className="w-4 h-4" />
              <span>Live Registration Open</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {upcomingWorkshops.map((workshop, index) => (
              <WorkshopCard
                key={workshop.id}
                workshop={workshop}
                index={index}
                onSelect={setSelectedWorkshop}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ──────────── Stats Section ──────────── */}
      <section className="py-20 bg-secondary-bg/50 border-y border-border-color/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <AnimatedCounter key={index} value={stat.value} suffix={stat.suffix} label={stat.label} />
            ))}
          </div>
        </div>
      </section>

      {/* ──────────── Past Workshops ──────────── */}
      <section className="py-24 relative">
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 max-w-md h-px bg-gradient-to-r from-transparent via-border-color to-transparent"
        />
        <div className="container mx-auto px-4 relative z-10">
          <SectionHeader title="Past Workshop Highlights" align="center" />
          <p className="text-secondary-text text-center max-w-2xl mx-auto mb-14 -mt-8">
            A look back at our most impactful workshops that helped hundreds of students kickstart their tech journeys.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pastWorkshops.map((workshop, index) => (
              <PastWorkshopCard key={workshop.id} workshop={workshop} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ──────────── Why Attend CTA ──────────── */}
      <section className="py-24 bg-secondary-bg/30 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary-accent/5 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-primary-accent/5 rounded-full blur-[100px]" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <SectionHeader title="Why Attend Our Workshops?" align="center" />
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {[
                { icon: GraduationCap, title: 'Expert-Led Training', desc: 'Learn from industry professionals with years of hands-on experience in robotics and AI.' },
                { icon: Wrench, title: 'Build Real Projects', desc: 'Take home the projects you build. Every workshop includes a complete kit and materials.' },
                { icon: Award, title: 'Get Certified', desc: 'Earn verifiable certificates that boost your resume and showcase your practical skills.' }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="glass-panel rounded-2xl p-8 hover:border-primary-accent transition-colors group flex flex-col items-center text-center"
                >
                  <div className="w-16 h-16 rounded-2xl bg-secondary-bg/80 flex items-center justify-center mb-6 group-hover:bg-primary-accent transition-colors duration-300 group-hover:shadow-[0_0_20px_rgba(255,122,0,0.4)]">
                    <item.icon className="w-8 h-8 text-primary-accent group-hover:text-primary-bg transition-colors duration-300" />
                  </div>
                  <h3 className="font-bold text-xl mb-3 font-poppins">{item.title}</h3>
                  <p className="text-secondary-text text-sm">{item.desc}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <a
                href="#upcoming"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('section:nth-of-type(2)')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 bg-primary-accent hover:bg-hover-accent text-primary-bg font-bold py-3.5 px-8 rounded-xl transition-all duration-300 shadow-[0_0_15px_rgba(255,122,0,0.3)] hover:shadow-[0_0_25px_rgba(255,122,0,0.5)] text-lg"
              >
                Browse Workshops
                <ChevronRight className="w-5 h-5" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />

      {/* Detail Modal */}
      {selectedWorkshop && (
        <WorkshopModal
          workshop={selectedWorkshop}
          onClose={() => setSelectedWorkshop(null)}
        />
      )}
    </div>
  );
};

export default Workshops;
