import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  Box,
  Check,
  CheckCircle2,
  Code2,
  Cpu,
  Factory,
  FileText,
  GraduationCap,
  Lightbulb,
  Mail,
  MessageSquare,
  Rocket,
  Send,
  Settings,
  ShieldCheck,
  Users,
  Zap,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { submitContactRequest } from '../services/api';

const HERO_IMAGE = '/protolab-hero.png';

const services = [
  {
    title: 'Custom 3D Printing',
    selectValue: '3D Printing',
    description: 'High-quality FDM & resin printing for functional prototypes and enclosures.',
    icon: Box,
  },
  {
    title: 'PCB Design & Manufacturing',
    selectValue: 'PCB Design',
    description: 'Schematic design, PCB layout, and production support.',
    icon: Cpu,
  },
  {
    title: 'Embedded System Development',
    selectValue: 'Embedded Systems',
    description: 'Firmware and hardware development for your custom applications.',
    icon: Code2,
  },
  {
    title: 'Sensor Integration & Robotics Prototyping',
    selectValue: 'Sensor Integration & Robotics',
    description: 'Integration of sensors, actuators and full robotics prototype development.',
    icon: Bot,
  },
];

const processSteps = [
  { title: 'Requirement Discussion', icon: Lightbulb },
  { title: 'Design & Planning', icon: FileText },
  { title: 'Development & Prototyping', icon: Settings },
  { title: 'Testing & Delivery', icon: Check },
];

const featuredProjects = [
  {
    title: 'RIG Desktop Enbodied AI LLM Multi-Model',
    image: '/arti-arm.png',
    description:
      'A functional robotic arm with servo motor control and gesture-based movement for assistive applications.',
    service: 'Sensor Integration & Robotics',
  },
  {
    title: 'Walking Piano',
    image: '/piano.png',
    description:
      'An interactive motion-based piano with sensors, LED lights and multiple tunes designed for public spaces and kids.',
    service: 'Embedded Systems',
  },
  {
    title: 'RC Car',
    image: '/rccar.png',
    description:
      'A remote controlled car with camera feed, obstacle detection and real-time wireless control using ESP32/Raspberry Pi.',
    service: 'Sensor Integration & Robotics',
  },
  {
    title: 'Hexpad Spider Robo',
    image: '/fourlegarm (2).png',
    description:
      'A stable and agile quadruped robot designed for rough terrain with servo control and autonomous movement capabilities.',
    service: 'Sensor Integration & Robotics',
  },
  {
    title: 'L-One Desktop Robotic Arm 2.0-Cyberbrick',
    image: '/l-one.png',
    description:
      'The L-one 2.0 is a 6-DoF robotic arm designed to perform precise and complex tasks in a workspace of 350x250x150mm. It can be controlled using voice commands, joystick, or computer interface, and features a modular design that allows for customization and easy repair.',
    service: 'Sensor Integration & Robotics',
  },
];

// `image` is intentionally empty for now. Set it to a path such as
// '/colleges.jpg' (file placed in /public) and the card shows it automatically.
const audiences = [
  {
    title: 'Colleges & Institutes',
    description: 'Project support, research prototypes, and lab setups.',
    icon: GraduationCap,
    image: null,
  },
  {
    title: 'Startups',
    description: 'Rapid prototyping and MVP development.',
    icon: Rocket,
    image: null,
  },
  {
    title: 'Local Industries',
    description: 'Custom hardware solutions and automation prototypes.',
    icon: Factory,
    image: null,
  },
];

const highlights = [
  { icon: Zap, title: 'Rapid Prototyping', description: 'From concept to working model in less time.' },
  { icon: ShieldCheck, title: 'Quality & Reliability', description: 'Tested and durable solutions.' },
  { icon: Users, title: 'Experienced Team', description: 'Hardware, software & robotics expertise.' },
  { icon: CheckCircle2, title: 'End-to-End Support', description: 'From design to delivery.' },
];

const organizationTypes = ['Startup', 'College', 'Research Institution', 'Industry', 'Individual', 'Other'];

const serviceOptions = [
  '3D Printing',
  'PCB Design',
  'Embedded Systems',
  'Sensor Integration & Robotics',
  'Multiple Services',
  'Other',
];

const initialForm = {
  name: '',
  email: '',
  mobile: '',
  organization: '',
  organizationType: '',
  service: '',
  description: '',
  budget: '',
  timeline: '',
  consent: false,
};

const SectionTitle = ({ children }) => (
  <div className="flex items-center justify-center gap-4">
    <span aria-hidden="true" className="h-px w-12 bg-gradient-to-r from-transparent to-[#FF7A00] sm:w-20" />
    <h2 className="font-poppins text-2xl font-bold text-white sm:text-3xl">{children}</h2>
    <span aria-hidden="true" className="h-px w-12 bg-gradient-to-l from-transparent to-[#FF7A00] sm:w-20" />
  </div>
);

const ProtoLab = () => {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState(() => {
    const requestedService = searchParams.get('service');
    return requestedService && serviceOptions.includes(requestedService)
      ? { ...initialForm, service: requestedService }
      : initialForm;
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState('');
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const previousTitle = document.title;
    const description = 'Custom 3D printing, PCB design, embedded systems, sensor integration and robotics prototyping services for startups, colleges and industries.';
    let metaDescription = document.querySelector('meta[name="description"]');
    const createdMeta = !metaDescription;
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.name = 'description';
      document.head.appendChild(metaDescription);
    }
    const previousDescription = metaDescription.content;
    document.title = 'Engineering & Prototyping Services | NeuroRob ProtoLab';
    metaDescription.content = description;

    return () => {
      document.title = previousTitle;
      if (createdMeta) {
        metaDescription.remove();
      } else {
        metaDescription.content = previousDescription;
      }
    };
  }, []);

  const scrollToEnquiry = (service = '') => {
    if (service) {
      setForm(current => ({ ...current, service }));
    }
    document.getElementById('project-enquiry')?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const updateField = (event) => {
    const { name, value, type, checked } = event.target;
    setForm(current => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
    if (status) setStatus('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    setStatus('');

    const message = [
      'NeuroRob ProtoLab project enquiry',
      `Organization: ${form.organization}`,
      `Organization type: ${form.organizationType}`,
      `Service required: ${form.service}`,
      `Estimated budget: ${form.budget || 'Not specified'}`,
      `Expected timeline: ${form.timeline || 'Not specified'}`,
      '',
      'Project description:',
      form.description,
      '',
      'Consent to be contacted: Yes',
    ].join('\n');

    try {
      await submitContactRequest({
        name: form.name.trim(),
        email: form.email.trim(),
        mobile: form.mobile.trim(),
        message,
      });
      setStatus('success');
      setForm(initialForm);
    } catch (error) {
      console.error('ProtoLab enquiry submission failed:', error);
      setStatus(error?.response?.data?.error || 'We could not send your enquiry. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const enterAnimation = prefersReducedMotion
    ? {}
    : { initial: { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.15 } };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#090909] text-white">
      <Navbar />

      <main>
        {/* HERO */}
        <section className="relative isolate overflow-hidden bg-[#090909] pt-28 sm:pt-32">
          {/* Background image: sits on the right, fades into the page colour on the left and bottom */}
          <div className="absolute inset-y-0 right-0 -z-20 w-full lg:w-[72%]">
            <img
              src={HERO_IMAGE}
              alt="Prototyping lab with a 3D printer, circuit boards, sensors and a robot chassis"
              className="h-full w-full object-cover object-[72%_30%] opacity-50 lg:opacity-100"
            />
          </div>
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#090909] via-[#090909]/85 to-transparent lg:via-[#090909]/55 lg:from-[#090909] lg:to-transparent lg:[background-image:linear-gradient(to_right,#090909_0%,#090909_34%,rgba(9,9,9,0.55)_52%,transparent_75%)]" />
          <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-[#090909] to-transparent" />

          <div className="container mx-auto px-4 pb-24 pt-10 sm:pb-28 lg:pb-32 lg:pt-14">
            <motion.div {...enterAnimation} transition={{ duration: 0.5 }} className="max-w-xl lg:max-w-[560px]">
              <p className="inline-flex items-center gap-2 rounded-lg border border-orange-500/30 bg-black/60 px-4 py-2 text-sm font-medium text-white">
                <Settings className="h-4 w-4 text-[#FF7A00]" aria-hidden="true" />
                Featured Projects
              </p>

              <h1 className="mt-6 flex items-start gap-2 font-poppins text-6xl font-extrabold leading-none tracking-tight sm:text-7xl">
                <span>
                  Proto<span className="text-[#FF7A00]">Lab</span>
                </span>
                <Settings className="mt-1 h-7 w-7 text-[#FF7A00] sm:h-9 sm:w-9" aria-hidden="true" />
              </h1>

              <p className="mt-5 font-poppins text-xl font-semibold text-[#FF9A3D] sm:text-2xl">
                From Concepts to Real-World Prototypes
              </p>
              <p className="mt-5 max-w-lg text-base leading-7 text-white/85">
                Explore our in-house prototypes built by students and engineers at NeuroRob — combining
                electronics, robotics, AI, and mechanical design to solve real-world problems.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => scrollToEnquiry()}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#FF7A00] px-7 py-3 font-bold text-black transition hover:bg-[#FF9638] focus:outline-none focus:ring-2 focus:ring-orange-300 focus:ring-offset-2 focus:ring-offset-[#090909] sm:w-auto"
                >
                  Get a Quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToEnquiry()}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg border border-white/40 bg-black/40 px-7 py-3 font-semibold text-white transition hover:border-[#FF7A00] hover:bg-black/70 focus:outline-none focus:ring-2 focus:ring-orange-300 sm:w-auto"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" /> Discuss Your Project
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* OUR SERVICES */}
        <section id="services" className="scroll-mt-28 bg-[#090909] pb-16 pt-6 sm:pb-20">
          <div className="container mx-auto px-4">
            <div className="mb-10 text-center">
              <SectionTitle>Our Services</SectionTitle>
              <p className="mt-3 text-sm text-white/80 sm:text-base">
                Comprehensive prototyping and product development support under one roof.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {services.map(({ title, selectValue, description, icon: Icon }) => (
                <motion.article
                  key={title}
                  {...enterAnimation}
                  transition={{ duration: 0.4 }}
                  className="relative min-h-[170px] rounded-xl border border-orange-500/25 bg-gradient-to-br from-orange-500/[0.07] to-white/[0.02] p-5 pb-16 transition-colors hover:border-orange-500/60"
                >
                  <div className="flex items-center gap-4">
                    <Icon className="h-10 w-10 shrink-0 text-[#FF7A00]" strokeWidth={1.5} aria-hidden="true" />
                    <h3 className="font-poppins text-base font-bold leading-snug text-white">{title}</h3>
                  </div>
                  <p className="mt-3 pr-10 text-sm leading-6 text-white/75">{description}</p>
                  <button
                    type="button"
                    onClick={() => scrollToEnquiry(selectValue)}
                    aria-label={`Discuss ${title}`}
                    className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#FF7A00]/70 text-[#FF7A00] transition hover:bg-[#FF7A00] hover:text-black focus:outline-none focus:ring-2 focus:ring-orange-300"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURED PROJECTS */}
        <section className="bg-[#090909] pb-14 pt-4 sm:pb-16">
          <div className="container mx-auto px-4">
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {featuredProjects.map(({ title, image, description, service }) => (
                <motion.article
                  key={title}
                  {...enterAnimation}
                  transition={{ duration: 0.4 }}
                  className="overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#151515] to-[#090909] transition-colors hover:border-orange-500/50"
                >
                  <img
                    src={image}
                    alt={title}
                    className="aspect-[3/2] w-full object-cover"
                    loading="lazy"
                  />
                  <div className="p-5">
                    <h2 className="font-poppins text-lg font-bold text-white">{title}</h2>
                    <p className="mt-2 min-h-20 text-sm leading-5 text-white/75">{description}</p>
                    <button
                      type="button"
                      onClick={() => scrollToEnquiry(service)}
                      className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/30 px-4 py-2 text-sm font-semibold text-white transition hover:border-[#FF7A00] hover:text-[#FF9A3D] focus:outline-none focus:ring-2 focus:ring-orange-300"
                    >
                      Discuss Project <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* OUR WORKING PROCESS */}
        <section className="border-y border-orange-500/20 bg-gradient-to-b from-[#120a04] via-[#0d0804] to-[#120a04] py-12 sm:py-14">
          <div className="container mx-auto px-4">
            <div className="mb-10 text-center">
              <SectionTitle>Our Working Process</SectionTitle>
            </div>
            <ol className="mx-auto grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2 lg:flex lg:items-center lg:justify-between lg:gap-4">
              {processSteps.map(({ title, icon: Icon }, index) => (
                <li key={title} className="flex items-center gap-4 lg:gap-4">
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-[#FF7A00]/80 bg-black/40">
                    <Icon className="h-6 w-6 text-[#FF7A00]" aria-hidden="true" />
                  </span>
                  <span className="flex-1 text-sm font-medium leading-5 text-white sm:max-w-[9rem] sm:flex-none">
                    {index + 1}. {title}
                  </span>
                  {index < processSteps.length - 1 && (
                    <ArrowRight className="ml-2 hidden h-5 w-5 shrink-0 text-[#FF7A00] lg:block" aria-hidden="true" />
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* WHO WE SERVE */}
        <section className="bg-[#090909] py-16 sm:py-20">
          <div className="container mx-auto px-4">
            <div className="mb-10 text-center">
              <SectionTitle>Who We Serve</SectionTitle>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {audiences.map(({ title, description, icon: Icon, image }) => (
                <motion.article
                  key={title}
                  {...enterAnimation}
                  transition={{ duration: 0.4 }}
                  className="relative isolate min-h-[200px] overflow-hidden rounded-xl border border-orange-500/25 bg-gradient-to-br from-orange-500/[0.12] via-[#140c06] to-[#090909]"
                >
                  {image && (
                    <>
                      <img src={image} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" loading="lazy" />
                      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#090909] via-[#090909]/70 to-[#090909]/20" />
                    </>
                  )}
                  <div className="flex min-h-[200px] flex-col justify-end p-6">
                    <Icon className="mb-3 h-9 w-9 text-[#FF7A00]" strokeWidth={1.5} aria-hidden="true" />
                    <h3 className="font-poppins text-xl font-bold text-white">{title}</h3>
                    <p className="mt-1 max-w-xs text-sm leading-6 text-white/85">{description}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA BANNER */}
        <section className="bg-[#090909] pb-12">
          <div className="container mx-auto px-4">
            <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-orange-500/40 bg-gradient-to-r from-[#FF7A00]/35 via-[#7a3a08]/30 to-[#1a0e05] p-6 sm:p-8 md:flex-row md:items-center">
              <div className="flex items-center gap-5">
                <span className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-white/40 sm:flex">
                  <FileText className="h-7 w-7 text-white" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-poppins text-2xl font-bold text-white sm:text-3xl">
                    Have a <span className="text-[#FFB066]">Project</span> in Mind?
                  </h2>
                  <p className="mt-2 text-sm text-white/90 sm:text-base">
                    Share your requirements and get a customized solution from our engineering team.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => scrollToEnquiry()}
                className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-[#FF7A00] px-7 py-3 font-bold text-black transition hover:bg-[#FF9638] focus:outline-none focus:ring-2 focus:ring-orange-300 focus:ring-offset-2 focus:ring-offset-[#2a1606] md:w-auto"
              >
                Get a Quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        {/* HIGHLIGHTS */}
        <section className="border-b border-white/10 bg-[#090909] pb-14">
          <div className="container mx-auto px-4">
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/15">
              {highlights.map(({ icon: Icon, title, description }) => (
                <li key={title} className="flex items-start gap-4 lg:px-6 lg:first:pl-0 lg:last:pr-0">
                  <Icon className="mt-0.5 h-9 w-9 shrink-0 text-[#FF7A00]" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <p className="font-poppins text-sm font-bold text-white">{title}</p>
                    <p className="mt-1 text-sm leading-5 text-white/70">{description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* PROJECT ENQUIRY FORM (kept: submits to the existing contact workflow) */}
        <section id="project-enquiry" className="scroll-mt-24 bg-[#0d0804] py-16 sm:py-20">
          <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <h2 className="font-poppins text-3xl font-bold sm:text-4xl">Tell us what you are building</h2>
              <p className="mt-5 max-w-xl leading-7 text-white/75">
                Share your requirements and our team will review them and discuss the next steps.
              </p>
              <div className="mt-8 space-y-4 text-sm text-white/85">
                <p className="flex items-start gap-3"><Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#FF7A00]" aria-hidden="true" /> Your enquiry goes to the existing NeuroRob contact workflow.</p>
                <p className="flex items-start gap-3"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#FF7A00]" aria-hidden="true" /> Your details are used only to follow up on this enquiry.</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="rounded-xl border border-orange-500/25 bg-[#161008] p-5 shadow-[0_20px_80px_rgba(0,0,0,0.25)] sm:p-8">
              {status === 'success' && (
                <div role="status" className="mb-5 rounded-lg border border-emerald-400/30 bg-emerald-400/10 p-4 text-sm text-emerald-200">
                  Thanks for reaching out. Your project enquiry was sent successfully.
                </div>
              )}
              {status && status !== 'success' && (
                <div role="alert" className="mb-5 rounded-lg border border-red-400/30 bg-red-400/10 p-4 text-sm text-red-200">
                  {status}
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Full name" name="name" value={form.name} onChange={updateField} required autoComplete="name" />
                <Field label="Work or contact email" name="email" type="email" value={form.email} onChange={updateField} required autoComplete="email" />
                <Field label="Phone number (optional)" name="mobile" type="tel" value={form.mobile} onChange={updateField} autoComplete="tel" />
                <Field label="Organization" name="organization" value={form.organization} onChange={updateField} required autoComplete="organization" />
                <SelectField label="Organization type" name="organizationType" value={form.organizationType} onChange={updateField} required options={organizationTypes} />
                <SelectField label="Service required" name="service" value={form.service} onChange={updateField} required options={serviceOptions} />
                <SelectField label="Estimated budget (optional)" name="budget" value={form.budget} onChange={updateField} options={['Under ₹10,000', '₹10,000–₹50,000', '₹50,000–₹2,00,000', 'Above ₹2,00,000', 'To be discussed']} />
                <Field label="Expected timeline (optional)" name="timeline" value={form.timeline} onChange={updateField} placeholder="e.g. To be discussed" />
                <label className="text-sm font-medium text-white/90 sm:col-span-2">
                  Project description
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={updateField}
                    required
                    rows={5}
                    placeholder="Describe what you are building, its application and any known technical requirements."
                    className="mt-2 w-full rounded-lg border border-white/15 bg-[#090909] px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#FF7A00] focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                  />
                </label>
                <label className="flex items-start gap-3 text-sm leading-6 text-white/70 sm:col-span-2">
                  <input
                    type="checkbox"
                    name="consent"
                    checked={form.consent}
                    onChange={updateField}
                    required
                    className="mt-1 h-4 w-4 rounded border-white/30 bg-[#090909] accent-[#FF7A00] focus:ring-2 focus:ring-orange-300"
                  />
                  <span>I agree that NeuroRob may use my information to respond to this enquiry.</span>
                </label>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#FF7A00] px-6 py-3 font-bold text-black transition hover:bg-[#FF9638] disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-orange-300 focus:ring-offset-2 focus:ring-offset-[#161008] sm:col-span-2"
                >
                  {isSubmitting ? 'Sending enquiry…' : 'Send Project Enquiry'}
                  {!isSubmitting && <Send className="h-4 w-4" aria-hidden="true" />}
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

const Field = ({ label, name, value, onChange, type = 'text', ...props }) => (
  <label className="text-sm font-medium text-white/90">
    {label}
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      className="mt-2 w-full rounded-lg border border-white/15 bg-[#090909] px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#FF7A00] focus:outline-none focus:ring-2 focus:ring-orange-500/20"
      {...props}
    />
  </label>
);

const SelectField = ({ label, name, value, onChange, options, required = false }) => (
  <label className="text-sm font-medium text-white/90">
    {label}
    <select
      name={name}
      value={value}
      onChange={onChange}
      required={required}
      className="mt-2 w-full rounded-lg border border-white/15 bg-[#090909] px-4 py-3 text-sm text-white focus:border-[#FF7A00] focus:outline-none focus:ring-2 focus:ring-orange-500/20"
    >
      <option value="">Select an option</option>
      {options.map(option => <option key={option} value={option}>{option}</option>)}
    </select>
  </label>
);

export default ProtoLab;