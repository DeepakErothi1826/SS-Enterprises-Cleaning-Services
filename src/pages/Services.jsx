import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Check, Percent, ChevronDown, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SERVICES, GUARANTEES, FAQ_SERVICES, COMPANY } from '../constants';
import Button from '../components/ui/Button';
import SectionTitle from '../components/ui/SectionTitle';
import ScrollReveal, { FadeIn } from '../components/ui/ScrollReveal';

const ServiceCard = ({ service, index }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateY, rotateX, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 flex flex-col h-full"
    >
      <div
        className="h-48 bg-cover bg-center"
        style={{ backgroundImage: `url(${service.img})`, transform: "translateZ(50px)" }}
      >
        <div className="w-full h-full bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
          <h3 className="text-2xl font-bold text-white shadow-sm" style={{ transform: "translateZ(75px)" }}>
            {service.title}
          </h3>
        </div>
      </div>

      <div className="p-6 flex-grow flex flex-col bg-white" style={{ transform: "translateZ(30px)" }}>
        <div className="mb-4">
          <span className="text-brand-mint font-bold text-sm uppercase tracking-wider">Starting from</span>
          <div className="text-3xl font-black text-brand-blue-dark">₹{service.price}</div>
        </div>

        <p className="text-gray-600 mb-6">{service.desc}</p>

        <ul className="space-y-3 mb-8 flex-grow">
          {service.includes.map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-gray-700">
              <Check size={18} className="text-green-500 mt-0.5 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <Link
          to="/contact"
          className="block w-full py-3 px-4 bg-brand-blue text-white text-center font-bold rounded-xl hover:bg-brand-gold hover:text-brand-blue-dark transition-colors shadow-md"
          style={{ transform: "translateZ(40px)" }}
        >
          Book This Service
        </Link>
      </div>
    </motion.div>
  );
};

const FaqItem = ({ question, answer, idx }) => {
  const [open, setOpen] = React.useState(false);
  return (
    <motion.div
      className="border border-gray-200 rounded-2xl overflow-hidden"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: idx * 0.05 }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left font-bold text-brand-blue-dark bg-white hover:bg-gray-50 transition-colors"
      >
        {question}
        <ChevronDown size={20} className={`transition-transform shrink-0 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <div className="px-5 pb-5 text-gray-600 leading-relaxed">{answer}</div>}
    </motion.div>
  );
};

export default function Services() {
  return (
    <div className="bg-gray-50 min-h-screen pt-12 pb-24 relative z-10">
      <div className="container mx-auto px-4">

        <SectionTitle
          subtitle="> Our Services"
          title="Premium Solutions for Every Space"
          description="We offer comprehensive deep cleaning packages tailored to your specific needs. Our expert team utilizes high-end equipment to deliver unmatched results."
          className="mx-auto"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 perspective-1000">
          {SERVICES.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>

        <ScrollReveal>
          <motion.div
            className="mt-16 bg-gradient-to-r from-brand-gold to-yellow-400 rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center gap-6 shadow-xl relative overflow-hidden"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 bg-white/10" />
            <Percent size={48} className="text-brand-blue-dark shrink-0 relative z-10" />
            <div className="flex-1 relative z-10">
              <h3 className="text-2xl md:text-3xl font-bold text-brand-blue-dark mb-2">First-Time Customer Offer</h3>
              <p className="text-brand-blue-dark/80">
                Book your first deep cleaning and get <strong>15% off</strong> on any package. Use code: <span className="bg-white px-3 py-1 rounded-lg font-bold">WELCOME15</span>
              </p>
            </div>
            <Button to="/contact" variant="secondary" size="lg" className="relative z-10 whitespace-nowrap shrink-0">
              Claim Offer
            </Button>
          </motion.div>
        </ScrollReveal>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {GUARANTEES.map((g, idx) => {
            const Icon = g.icon;
            return (
              <FadeIn key={idx} delay={idx * 0.1}>
                <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm text-center h-full">
                  <div className="w-16 h-16 bg-brand-mint/10 rounded-2xl flex items-center justify-center mx-auto mb-5">
                    <Icon size={36} className="text-brand-mint" />
                  </div>
                  <h4 className="font-bold text-brand-blue-dark text-lg mb-3">{g.title}</h4>
                  <p className="text-gray-600 text-sm">{g.desc}</p>
                </div>
              </FadeIn>
            );
          })}
        </div>

        <ScrollReveal>
          <motion.div
            className="mt-16 bg-brand-blue-dark rounded-3xl p-10 flex flex-col md:flex-row items-center justify-between text-white shadow-2xl overflow-hidden relative"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="absolute -top-20 -right-20 w-64 h-64 border-[30px] border-brand-blue rounded-full opacity-50" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 border-[30px] border-brand-mint rounded-full opacity-20" />

            <div className="relative z-10 max-w-2xl mb-8 md:mb-0">
              <h3 className="text-3xl font-bold mb-4">Need a Custom Cleaning Plan?</h3>
              <p className="text-blue-200 text-lg">
                Have a unique requirement, a large commercial space, or need regular maintenance? We provide customized quotes based on your exact specifications.
              </p>
            </div>
            <div className="relative z-10 flex flex-col sm:flex-row gap-4 items-center">
              <Button to="/contact" variant="cta" size="lg" className="whitespace-nowrap">
                Get Custom Quote
              </Button>
              <a
                href={`tel:${COMPANY.phone.replace(/\s/g, '')}`}
                className="inline-flex items-center gap-2 text-white border-2 border-white/30 px-6 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                <Phone size={18} />
                Call Now
              </a>
            </div>
          </motion.div>
        </ScrollReveal>

        <div className="mt-16 max-w-3xl mx-auto">
          <SectionTitle
            title="Frequently Asked Questions"
            className="mx-auto"
          />
          <div className="space-y-3">
            {FAQ_SERVICES.map((faq, idx) => (
              <FaqItem key={idx} {...faq} idx={idx} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
