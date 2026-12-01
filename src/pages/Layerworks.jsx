import React from 'react';
import { motion } from 'framer-motion';
import {
  Boxes,
  Printer,
  Paintbrush,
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

const LAYERWORKS_HERO_IMAGE = '/layer-work-bg.png';

const services = [
  {
    icon: Boxes,
    title: '3D Design',
    description:
      'CAD modeling, product design, and 3D scanning or reverse engineering, for parts ranging from a single bracket to a fully assembled product.',
    points: ['CAD modeling & product design', '3D scanning & reverse engineering', 'Printability-checked geometry'],
  },
  {
    icon: Printer,
    title: '3D Printing',
    description:
      "Multi-technology printing — FDM, resin (SLA/DLP), and SLS — matched to the part's material, strength, and finish requirements.",
    points: ['FDM, resin & SLS printing', 'Wide material range', 'Printability review before production'],
  },
  {
    icon: Paintbrush,
    title: 'Finishing & Assembly',
    description:
      'Post-processing that takes a part from printed to presentation-ready — support removal, sanding, painting, and multi-part assembly.',
    points: ['Sanding & vapor smoothing', 'Priming, painting & dyeing', 'Multi-part assembly'],
  },
  {
    icon: PackageSearch,
    title: 'Prototyping & Small-Batch Production',
    description:
      'Iterative prototype runs through to low-volume production, so a design can be refined and validated before committing to larger quantities.',
    points: ['Iterative prototype runs', 'Design-for-print feedback', 'Low-volume production runs'],
  },
];

const orderSteps = [
  {
    no: '01',
    title: 'Upload Design Files',
    description: 'Customer submits STL or STEP files, or a sketch and reference images if design work is needed first.',
  },
  {
    no: '02',
    title: 'Design & Printability Review',
    description: 'A designer checks wall thickness, overhangs, tolerances, and print orientation, flagging issues before production.',
  },
  {
    no: '03',
    title: 'Printing',
    description: 'Parts are printed on the machine best suited to the material and finish required — FDM, resin, or SLS.',
  },
  {
    no: '04',
    title: 'Finishing & Assembly',
    description: 'Supports are removed, surfaces are sanded or post-cured, and parts are painted, dyed, or assembled as needed.',
  },
  {
    no: '05',
    title: 'Shipping',
    description: 'Finished parts are inspected, packed, and shipped.',
  },
];

const specs = [
  { label: 'Print technologies', value: 'FDM, Resin (SLA/DLP), SLS' },
  { label: 'Build volume', value: '300 x 300 x 400 mm (FDM); 145 x 145 x 175 mm (resin)' },
  { label: 'Layer resolution', value: '50–300 microns' },
  { label: 'Materials', value: 'PLA, PETG, ABS, Nylon, TPU, standard/tough/flexible resin, PA12 (SLS)' },
  { label: 'Dimensional tolerance', value: '± 0.2 mm (typical)' },
  { label: 'Max part size', value: '400 mm single piece (larger via multi-part assembly)' },
  { label: 'Finishing options', value: 'Sanding, priming & painting, vapor smoothing, dyeing' },
  { label: 'Standard turnaround', value: '3–5 business days' },
  { label: 'Expedited turnaround', value: '24–48 hours (fee applies)' },
];

const objectives = [
  'Provide 3D design, printing, and finishing services under a single, accountable process',
  'Maintain a printability review on every file to reduce failed prints and wasted material',
  'Support both one-off prototypes and small production runs',
  'Offer transparent pricing across multiple print technologies and materials',
  'Build direct communication between customers and the designers handling their parts',
];

const Layerworks = () => {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-primary-bg">
      <Navbar />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[#121212] pt-28 sm:pt-32">
        <div className="absolute inset-y-0 right-0 -z-20 w-full lg:w-[72%]">
          <img
            src={LAYERWORKS_HERO_IMAGE}
            alt="3D design and printing workshop with CAD models and printed parts"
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
              3D Design & Printing
            </p>
            <h1 className="mt-6 font-poppins text-6xl font-extrabold leading-none tracking-tight sm:text-7xl">
              Layer<span className="text-primary-accent">works</span>
            </h1>
            <p className="mt-5 font-poppins text-xl font-semibold text-primary-accent sm:text-2xl">
              End-to-End 3D Design &amp; Printing
            </p>
            <p className="mt-5 max-w-lg text-base leading-7 text-white/85">
              End-to-end product development — from CAD modeling and design, through
              multi-technology 3D printing, to finishing and small-batch production. Built for
              makers, students, product designers, and small businesses turning an idea into a
              physical part.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#layerworks-contact"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-primary-accent px-7 py-3 font-bold text-primary-bg transition hover:bg-hover-accent focus:outline-none focus:ring-2 focus:ring-primary-accent focus:ring-offset-2 focus:ring-offset-[#121212]"
              >
                Request a Quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#layerworks-services"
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
              Additive manufacturing has moved from a prototyping novelty to a standard part of
              product development, used across industrial design, engineering, education, and
              small-batch manufacturing. Yet many independent designers, students, and small
              businesses still face a common obstacle: design, printing, and finishing are often
              handled by separate vendors, each with its own file requirements, lead times, and
              quality standards.
            </p>
            <p>
              Layerworks addresses this gap by offering design, printing, and finishing under one
              roof, with a printability review on every file before production. This reduces
              failed prints, shortens the path from concept to physical part, and gives customers
              one point of contact for the whole process.
            </p>
          </div>
        </div>
      </section>

      {/* Services Offered */}
      <section id="layerworks-services" className="py-24">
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
            From upload to your doorstep — every part follows the same track.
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
                <span className="text-sm font-medium text-white text-right">{spec.value}</span>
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
      <section id="layerworks-contact" className="py-24 border-t border-border-color/50">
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

export default Layerworks;
