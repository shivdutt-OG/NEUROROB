import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import {
  Box,
  Bot,
  Cog,
  Cpu,
  Layers,
  Radio,
  Zap,
  Users,
  Award,
  TrendingUp,
  Wrench,
  Users as CommunityIcon
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import SectionHeader from '../components/SectionHeader';
import CategoryCard from '../components/CategoryCard';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';


// Cubic ease-out: decelerates as it approaches the end. Used by the
// animated counter for a much more satisfying number-roll than linear.
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

// Custom Animated Counter Component
// Uses requestAnimationFrame (paused when the tab is backgrounded, smoother
// than setInterval) and an easeOutCubic curve so the count visibly
// decelerates into the final value.
const AnimatedCounter = ({ value, label, suffix = "" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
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
      const eased = easeOutCubic(progress);
      setCount(Math.floor(eased * end));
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
      transition={{ duration: 0.5, ease: "easeOut" }}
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

const Home = () => {
  const categoryDefinitions = [
    { title: 'Electronics & Power', icon: Cpu, image: '/01_electronics_power.png', description: 'Enclosures, battery holders, power module mounts and protection cases.' },
    { title: 'Structure & Accessories', icon: Box, image: '/02_structure_accessories.png', description: 'Brackets, connectors, spacers and assembly parts for strong builds.' },
    { title: 'Tools & Utility Parts', icon: Wrench, image: '/03_tools_utility_parts.png', description: 'Workshop tools, holders, organizers and helpful accessories.' },
    { title: 'Custom Robotic Attachments', icon: Bot, image: '/04_custom_robotic_attachments.png', description: 'Grippers, arms, mounts and end effectors for robotics applications.' },
    { title: 'Motor & Motion', icon: Cog, image: '/05_motor_motion.png', description: 'Motor mounts, servo brackets, gear mounts and motion mechanisms.' },
    { title: 'Sensor Mounts & Holders', icon: Radio, image: '/06_sensor_mounts_holders.png', description: 'Mounts for ultrasonic, IR, camera, LiDAR and other sensors.' },
    { title: 'Electronics Mounting', icon: Layers, image: '/07_electronics_mounting.png', description: 'Development board mounts, PCB holders, standoffs and module cases.' }
  ];

  const showcaseProducts = [
    { name: 'Adjustable Ultrasonic Sensor Mount', subtitle: 'For HC-SR04', image: '/08_adjustable_ultrasonic_sensor_mount.png', category: 'Sensor Mounts & Holders' },
    { name: 'ESP32 Development Board Enclosure', subtitle: 'With ventilation', image: '/09_esp32_development_board_enclosure.png', category: 'Electronics & Power' },
    { name: 'N20 Motor Mount', subtitle: 'Set of 2', image: '/10_n20_motor_mount.png', category: 'Motor & Motion' },
    { name: 'Cable Management Clip', subtitle: 'Multi-wire holder', image: '/11_cable_management_clip.png', category: 'Structure & Accessories' }
  ];

  const stats = [
    { value: "1000", suffix: "+", label: "Students Trained" },
    { value: "200", suffix: "+", label: "DIY Products" },
    { value: "95", suffix: "%", label: "Positive Feedback" },
    { value: "500", suffix: "+", label: "Projects Built" }
  ];

  const benefits = [
    { icon: Wrench, title: "Hands-On Learning", description: "Practical knowledge through real projects and experiments" },
    { icon: Users, title: "Expert Mentors", description: "Learn directly from industry professionals and educators" },
    { icon: Award, title: "Certification", description: "Get certified and boost your career opportunities" },
    { icon: CommunityIcon, title: "Community Support", description: "Join a passionate robotics and makers community" },
    { icon: TrendingUp, title: "Affordable Kits", description: "High-quality kits at reasonable prices for all students" },
    { icon: Zap, title: "Innovative Projects", description: "Work on real-world innovative ideas and solutions" }
  ];

  return (
    <div className="relative">
      {/* Animated Gradient Background layer */}
      <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 100, 0], y: [0, -50, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-primary-accent/5 rounded-full blur-[150px]"
        />
        <motion.div
          animate={{ x: [0, -100, 0], y: [0, 50, 0], scale: [1, 1.3, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute top-[40%] -right-[10%] w-[60%] h-[60%] bg-secondary-accent/5 rounded-full blur-[150px]"
        />
      </div>
      <Navbar />
      <Hero />

      {/* Product categories */}
      <section
        className="relative overflow-hidden border-y border-white/[0.06] py-10 sm:py-12"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
          backgroundSize: '36px 36px'
        }}
      >
        <div className="container mx-auto relative z-10 px-4">
          <div className="relative mb-7 flex min-h-[85px] items-end overflow-hidden sm:mb-8">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/90 to-transparent" />
            <div className="relative z-10">
              <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.45em] text-primary-accent sm:text-xs">
                Product Categories
              </p>
              <h2 className="font-poppins text-3xl font-black uppercase leading-tight tracking-wide text-white sm:text-4xl lg:text-[2.65rem]">
                Shop <span className="text-primary-accent">Robotics</span> Components
              </h2>
              <p className="mt-1 text-sm text-secondary-text sm:text-base">
                Purpose-built parts for robotics, electronics and prototyping.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
            {categoryDefinitions.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: (index % 4) * 0.06 }}
                className={`h-full sm:col-span-1 ${index < 4 ? 'lg:col-span-3' : 'lg:col-span-4'}`}
              >
                <CategoryCard
                  icon={category.icon}
                  title={category.title}
                  description={category.description}
                  image={category.image}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="relative overflow-hidden bg-secondary-bg/30 py-9 sm:py-11"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
          backgroundSize: '36px 36px'
        }}
      >
          <div className="container mx-auto relative z-10 px-4">
            <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.45em] text-primary-accent sm:text-xs">
                  Best Selling
                </p>
                <h2 className="font-poppins text-3xl font-black uppercase leading-tight tracking-wide text-white sm:text-4xl">
                  Popular <span className="text-primary-accent">Robotics</span> Components
                </h2>
              </div>
              <Link
                to="/products"
                className="flex shrink-0 items-center gap-2 text-sm font-medium text-secondary-text transition-colors hover:text-primary-accent"
              >
                View All Products <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {showcaseProducts.map((product) => (
                <Link
                  key={product.name}
                  to={`/products?category=${encodeURIComponent(product.category)}`}
                  className="group flex min-h-[112px] items-center gap-3 rounded-xl border border-border-color bg-[#111]/90 p-3 transition-all hover:border-primary-accent"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-20 w-24 shrink-0 rounded-lg object-cover"
                  />
                  <div className="min-w-0">
                    <h3 className="line-clamp-2 text-sm font-bold leading-snug text-white">{product.name}</h3>
                    <p className="mt-1 text-xs text-secondary-text">{product.subtitle}</p>
                    <span className="mt-2 inline-block text-xs font-semibold text-primary-accent transition-transform group-hover:translate-x-1">
                      View details <span aria-hidden="true">→</span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-secondary-bg/50 border-y border-border-color/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <AnimatedCounter key={index} value={stat.value} suffix={stat.suffix} label={stat.label} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose NeuroRob */}
      <section className="py-24 relative">
        {/* Section divider drawn in on scroll. */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 max-w-md h-px
                     bg-gradient-to-r from-transparent via-border-color to-transparent"
        />
        <div className="container mx-auto px-4 relative z-10">
          <SectionHeader title="Why Choose NeuroRob?" align="center" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-panel rounded-2xl p-8 hover:border-primary-accent transition-colors group flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-secondary-bg/80 flex items-center justify-center mb-6 group-hover:bg-primary-accent transition-colors duration-300 group-hover:shadow-[0_0_20px_rgba(255,122,0,0.4)]">
                  <benefit.icon className="w-8 h-8 text-primary-accent group-hover:text-primary-bg transition-colors duration-300" />
                </div>
                <h3 className="font-bold text-xl mb-3 font-poppins">{benefit.title}</h3>
                <p className="text-secondary-text">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ContactForm />
      <Footer />

    </div>
  );
};

export default Home;