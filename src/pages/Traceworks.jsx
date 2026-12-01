import React from 'react';
import { motion } from 'framer-motion';
import {
  Cpu,
  Factory,
  Layers,
  PackageSearch,
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SectionHeader from '../components/SectionHeader';
import SnakeProcessPath from '../components/SnakeProcessPath';

const TRACEWORKS_HERO_IMAGE = '/trace-work-bg.png';

const services = [
  {
    icon: Cpu,
    title: 'PCB Design',
    description:
      "Schematic capture and layout for boards ranging from simple two-layer designs to dense multilayer stacks, with signal integrity considered from the first trace.",
    points: ['Schematic capture', 'Layer stack-up planning', 'DFM-checked layout'],
  },
  {
    icon: Factory,
    title: 'PCB Manufacturing',
    description:
      'In-house fabrication across FR4, aluminum, and flex substrates, from 1 to 12 layers, built to the tolerances each design requires.',
    points: ['1–12 layer boards', 'Multiple base materials', 'HASL, ENIG & OSP surface finishes'],
  },
  {
    icon: Layers,
    title: 'Assembly (PCBA)',
    description:
      'SMT and through-hole component assembly with 100% automated optical inspection (AOI), suited to both small prototype batches and larger production runs.',
    points: ['SMT & through-hole placement', 'AOI and functional testing', 'Turnkey or consigned assembly'],
  },
  {
    icon: PackageSearch,
    title: 'Prototyping & Sourcing',
    description:
      'Small-batch prototype runs and bill-of-materials (BOM) sourcing, allowing a design to be validated before committing to a full production quantity.',
    points: ['Low-volume prototype runs', 'BOM sourcing and component alternates', 'Design feedback before production'],
  },
];

const orderSteps = [
  {
    no: '01',
    title: 'Upload Design Files',
    description: 'Customer submits Gerber files, a BOM, and pick-and-place files, or a schematic if layout support is needed.',
  },
  {
    no: '02',
    title: 'DFM Review',
    description: 'An engineer manually checks trace widths, clearances, and stack-up, flagging issues before fabrication begins.',
  },
  {
    no: '03',
    title: 'Fabrication',
    description: 'Boards are etched, drilled, and finished panel by panel, with an electrical test performed on every panel.',
  },
  {
    no: '04',
    title: 'Assembly & Testing',
    description: 'Components are placed and soldered, then inspected under AOI; functional testing is available for turnkey orders.',
  },
  {
    no: '05',
    title: 'Shipping',
    description: 'Completed boards are packed and shipped with a test report included.',
  },
];

const specs = [
  { label: 'Layer count', value: '1–12 layers' },
  { label: 'Min. trace / space', value: '3 mil / 3 mil' },
  { label: 'Min. hole size', value: '0.15 mm (mechanical)' },
  { label: 'Board thickness', value: '0.4 mm – 3.2 mm' },
  { label: 'Surface finish', value: 'HASL, Lead-free HASL, ENIG, OSP' },
  { label: 'Copper weight', value: '0.5 oz – 4 oz' },
  { label: 'Base material', value: 'FR4, Aluminum (MCPCB), Flex (polyimide)' },
  { label: 'Max panel size', value: '500 mm x 600 mm' },
  { label: 'Standard turnaround', value: '5–7 business days' },
  { label: 'Expedited turnaround', value: '24–72 hours (fee applies)' },
];

const objectives = [
  'Provide PCB design, manufacturing, and assembly services under a single, accountable process',
  'Maintain a manual DFM review on every order to reduce errors and rework',
  'Keep minimum order quantities low enough to support prototypes and small batches',
  'Offer transparent pricing and realistic, dependable turnaround times',
  'Build direct communication between customers and the engineers handling their boards',
];

const Traceworks = () => {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-primary-bg">
      <Navbar />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[#121212] pt-28 sm:pt-32">
        <div className="absolute inset-y-0 right-0 -z-20 w-full lg:w-[72%]">
          <img
            src={TRACEWORKS_HERO_IMAGE}
            alt="PCB design and electronics manufacturing workshop"
            loading="lazy"
            className="h-full w-full object-cover object-[65%_50%] opacity-50 lg:opacity-100"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#121212] via-[#121212]/85 to-transparent lg:[background-image:linear-gradient(to_right,#121212_0%,#121212_34%,rgba(18,18,18,0.55)_52%,transparent_75%)]" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-[#121212] to-transparent" />

        <div className="container mx-auto px-4 pb-24 pt-10 sm:pb-28 lg:pb-32 lg:pt-14">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="max-w-xl lg:max-w-[560px]"
          >
            <p className="inline-flex items-center gap-2 rounded-lg border border-primary-accent/30 bg-black/60 px-4 py-2 text-sm font-medium text-white">
              <span className="h-2 w-2 rounded-full bg-primary-accent" aria-hidden="true" />
              PCB Design & Manufacturing
            </p>
            <h1 className="mt-6 font-poppins text-6xl font-extrabold leading-none tracking-tight sm:text-7xl">
              Trace<span className="text-primary-accent">works</span>
            </h1>
            <p className="mt-5 font-poppins text-xl font-semibold text-primary-accent sm:text-2xl">
              End-to-End PCB Design &amp; Manufacturing
            </p>
            <p className="mt-5 max-w-lg text-base leading-7 text-white/85">
              End-to-end PCB service — from schematic and layout design, through in-house
              fabrication, to component assembly (PCBA) and low-volume prototyping. Built for
              makers, student projects, startups, and small engineering teams who need reliable,
              fast-turnaround PCB work without coordinating separate vendors.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#traceworks-contact"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-primary-accent px-7 py-3 font-bold text-primary-bg transition hover:bg-hover-accent focus:outline-none focus:ring-2 focus:ring-primary-accent focus:ring-offset-2 focus:ring-offset-[#121212]"
              >
                Request a Quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#traceworks-services"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/40 bg-black/40 px-7 py-3 font-semibold text-white transition hover:border-primary-accent hover:bg-black/70 focus:outline-none focus:ring-2 focus:ring-primary-accent"
              >
                Explore Services
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 border-b border-border-color/50">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="glass-panel p-8 md:p-10 rounded-2xl space-y-4 text-secondary-text leading-relaxed">
            <p>
              The electronics manufacturing industry has grown rapidly alongside IoT devices,
              robotics, and embedded systems, creating steady demand for printed circuit boards at
              every stage of product development. Most independent designers and small teams,
              however, face a common obstacle: PCB design, fabrication, and assembly are typically
              handled by separate vendors, each with its own lead times, minimum order quantities,
              and communication gaps.
            </p>
            <p>
              Traceworks addresses this gap by offering design, manufacturing, and assembly under
              one roof, with direct engineering support and a manual DFM review on every order.
              This reduces the number of vendors a customer has to manage, shortens overall
              turnaround time, and catches design issues before they become costly fabrication
              errors.
            </p>
          </div>
        </div>
      </section>

      {/* Services Offered */}
      <section id="traceworks-services" className="py-24">
        <div className="container mx-auto px-4">
          <SectionHeader title="Services Offered" align="center" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="glass-panel p-7 rounded-2xl hover:border-primary-accent/50 transition-colors duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary-accent/10 flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6 text-primary-accent" />
                  </div>
                  <h3 className="text-xl font-bold font-poppins mb-3">{service.title}</h3>
                  <p className="text-secondary-text text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-center gap-2 text-sm text-gray-300">
                        <CheckCircle2 className="w-4 h-4 text-primary-accent shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Order Process */}
      <section className="py-24 border-t border-border-color/50 overflow-hidden">
        <div className="container mx-auto px-4">
          <SectionHeader title="Order Process" align="center" />
          <p className="text-center text-secondary-text max-w-xl mx-auto -mt-6 mb-4">
            From upload to your doorstep — every board follows the same track.
          </p>
          <div className="max-w-5xl mx-auto">
            <SnakeProcessPath steps={orderSteps} />
          </div>
        </div>
      </section>

      {/* Shop Capabilities */}
      <section className="py-24 border-t border-border-color/50">
        <div className="container mx-auto px-4">
          <SectionHeader title="Shop Capabilities" align="center" />
          <div className="max-w-3xl mx-auto glass-panel rounded-2xl overflow-hidden">
            {specs.map((spec, index) => (
              <div
                key={spec.label}
                className={`flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-6 py-4 ${
                  index !== specs.length - 1 ? 'border-b border-border-color/50' : ''
                }`}
              >
                <span className="text-sm text-secondary-text">{spec.label}</span>
                <span className="text-sm font-medium text-white">{spec.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section className="py-24 border-t border-border-color/50">
        <div className="container mx-auto px-4">
          <SectionHeader title="Objectives" align="center" />
          <div className="max-w-3xl mx-auto grid gap-4">
            {objectives.map((objective) => (
              <div key={objective} className="glass-panel p-5 rounded-xl flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary-accent shrink-0 mt-0.5" />
                <p className="text-sm text-gray-300 leading-relaxed">{objective}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="traceworks-contact" className="py-24 border-t border-border-color/50">
        <div className="container mx-auto px-4">
          <SectionHeader title="Contact" align="center" />
          <div className="max-w-2xl mx-auto glass-panel p-8 rounded-2xl grid sm:grid-cols-3 gap-6 text-center">
            <div className="flex flex-col items-center gap-2">
              <Mail className="w-5 h-5 text-primary-accent" />
              <a href="mailto:neurorobx@gmail.com" className="text-sm text-gray-300 hover:text-primary-accent transition-colors break-all">
                neurorobx@gmail.com
              </a>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Phone className="w-5 h-5 text-primary-accent" />
              <a href="tel:+919313971693" className="text-sm text-gray-300 hover:text-primary-accent transition-colors">
                +91 93139 71693
              </a>
            </div>
            <div className="flex flex-col items-center gap-2">
              <MapPin className="w-5 h-5 text-primary-accent" />
              <span className="text-sm text-gray-300">Vadodara, Gujarat, India</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Traceworks;
