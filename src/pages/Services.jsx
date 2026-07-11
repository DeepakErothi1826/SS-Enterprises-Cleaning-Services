import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Check, Percent, Shield, Clock, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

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
        <ChevronDown size={20} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <div className="px-5 pb-5 text-gray-600">{answer}</div>}
    </motion.div>
  );
};

export default function Services() {
  const servicesData = [
    {
      title: "Carpet & Upholstery",
      price: "300",
      img: "./images/upholstery.jpg",
      desc: "Deep extraction cleaning to remove dust mites, allergens, and stubborn stains.",
      includes: ["Pre-treatment of spots & stains", "Hot water extraction method", "Fabric protection application", "Deodorizing and sanitizing"]
    },
    {
      title: "Full Home Deep Cleaning",
      price: "2500",
      img: "./images/cleaner.jpg",
      desc: "Top-to-bottom intensive cleaning for homes requiring a reset.",
      includes: ["All rooms, bathrooms & kitchen", "Inside cabinets & appliances", "Fan & light fixture dusting", "Floor scrubbing & sanitization"]
    },
    {
      title: "Window Washing Wizards",
      price: "500",
      img: "./images/windows.jpg",
      desc: "Streak-free interior and exterior window cleaning for crystal clear views.",
      includes: ["Glass cleaning inside & out", "Window sill & track cleaning", "Screen dusting & washing", "Hard water stain removal"]
    },
    {
      title: "Post-Construction",
      price: "4000",
      img: "./images/construction.jpg",
      desc: "Specialized removal of fine drywall dust and construction debris.",
      includes: ["Heavy dust removal", "Sticker & residue removal", "Detailed vacuuming of all crevices", "Multi-stage floor cleaning"]
    },
    {
      title: "Kitchen Deep Cleaning",
      price: "1500",
      img: "./images/kitchen.jpg",
      desc: "Degreasing and sanitizing every surface in your kitchen from top to bottom.",
      includes: ["Chimney & exhaust cleaning", "Oven & hob degreasing", "Inside cabinet & drawer wipe-down", "Sink & counter deep scrub"]
    },
    {
      title: "Bathroom Deep Cleaning",
      price: "1200",
      img: "./images/bathroom.jpg",
      desc: "Restore the sparkle to your bathroom with our thorough cleaning process.",
      includes: ["Tile & grout scrubbing", "Toilet deep sanitization", "Mirror & glass polishing", "Mold & mildew treatment"]
    },
    {
      title: "Office & Commercial",
      price: "5000",
      img: "./images/office.jpg",
      desc: "Keep your workspace hygienic and presentable for employees and clients.",
      includes: ["Workstation & desk sanitization", "Floor vacuuming & mopping", "Waste disposal & bin cleaning", "High-touch point disinfection"]
    },
    {
      title: "Moving In/Out Cleaning",
      price: "3000",
      img: "./images/moving.jpg",
      desc: "Make your move stress-free with a complete clean of your old or new property.",
      includes: ["Full property deep clean", "Inside cupboard & shelf cleaning", "Floor & wall spot cleaning", "Balcony & window cleaning"]
    },
  ];

  const faqData = [
    { question: "How long does a deep cleaning take?", answer: "A typical 2BHK home takes 4-6 hours. Larger homes may take 6-8 hours. We'll give you an accurate estimate at the time of booking." },
    { question: "Do I need to be home during the cleaning?", answer: "Not necessarily. Many clients provide us with access keys and trust us to clean while they're away. However, we recommend being present for the final walkthrough." },
    { question: "What products do you use?", answer: "We use eco-friendly, non-toxic cleaning solutions that are safe for children and pets. If you have specific product preferences, let us know and we'll accommodate." },
    { question: "Do you provide cleaning equipment?", answer: "Yes, we bring all necessary equipment — vacuum cleaners, steam cleaners, microfiber cloths, mops, ladders, and all cleaning solutions. You don't need to provide anything." },
    { question: "What areas of Mumbai do you service?", answer: "We primarily service Ghatkopar, Vikhroli, Powai, Kanjurmarg, Bhandup, Mulund, and nearby suburbs. Contact us for areas outside this range." },
    { question: "Can I get a refund if I'm not satisfied?", answer: "We offer a 100% satisfaction guarantee. If you're unhappy with any area, we'll re-clean it at no extra cost. If you're still not satisfied, we'll refund the portion for that area." },
  ];

  return (
    <div className="bg-gray-50 min-h-screen pt-12 pb-24 relative z-10">
      <div className="container mx-auto px-4">
        
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.p 
            className="text-brand-mint font-bold tracking-widest uppercase mb-2"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            &gt; Our Services
          </motion.p>
          <motion.h1 
            className="text-4xl md:text-5xl font-extrabold text-brand-blue-dark mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Premium Solutions for Every Space
          </motion.h1>
          <motion.p 
            className="text-gray-600 text-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            We offer comprehensive deep cleaning packages tailored to your specific needs. Our expert team utilizes high-end equipment to deliver unmatched results.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 perspective-1000">
          {servicesData.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>

        {/* Discount Banner */}
        <motion.div 
          className="mt-16 bg-gradient-to-r from-brand-gold to-yellow-400 rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center gap-6 shadow-xl relative overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <div className="absolute inset-0 bg-white/10"></div>
          <Percent size={48} className="text-brand-blue-dark shrink-0 relative z-10" />
          <div className="flex-1 relative z-10">
            <h3 className="text-2xl md:text-3xl font-bold text-brand-blue-dark mb-2">First-Time Customer Offer</h3>
            <p className="text-brand-blue-dark/80">Book your first deep cleaning and get <strong>15% off</strong> on any package. Use code: <span className="bg-white px-3 py-1 rounded-lg font-bold">WELCOME15</span></p>
          </div>
          <Link to="/contact" className="relative z-10 bg-brand-blue-dark text-white font-bold py-3 px-8 rounded-full hover:bg-brand-blue transition-colors whitespace-nowrap">
            Claim Offer
          </Link>
        </motion.div>

        {/* Guarantees */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <Shield size={40} className="text-brand-mint mx-auto mb-4" />
            <h4 className="font-bold text-brand-blue-dark text-lg mb-2">Insured & Bonded</h4>
            <p className="text-gray-600 text-sm">Full liability insurance coverage for your peace of mind.</p>
          </motion.div>
          <motion.div
            className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Clock size={40} className="text-brand-mint mx-auto mb-4" />
            <h4 className="font-bold text-brand-blue-dark text-lg mb-2">On-Time Guarantee</h4>
            <p className="text-gray-600 text-sm">We arrive at your scheduled time or the service is free.</p>
          </motion.div>
          <motion.div
            className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <Check size={40} className="text-brand-mint mx-auto mb-4" />
            <h4 className="font-bold text-brand-blue-dark text-lg mb-2">72-Hour Re-Clean</h4>
            <p className="text-gray-600 text-sm">Not satisfied? We'll re-clean any area within 72 hours for free.</p>
          </motion.div>
        </div>

        {/* Custom Pricing Banner */}
        <motion.div 
          className="mt-16 bg-brand-blue-dark rounded-3xl p-10 flex flex-col md:flex-row items-center justify-between text-white shadow-2xl overflow-hidden relative"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="absolute -top-20 -right-20 w-64 h-64 border-[30px] border-brand-blue rounded-full opacity-50"></div>
          <div className="absolute -bottom-20 -left-20 w-64 h-64 border-[30px] border-brand-mint rounded-full opacity-20"></div>

          <div className="relative z-10 max-w-2xl mb-8 md:mb-0">
            <h3 className="text-3xl font-bold mb-4">Need a Custom Cleaning Plan?</h3>
            <p className="text-blue-200 text-lg">
              Have a unique requirement, a large commercial space, or need regular maintenance? We provide customized quotes based on your exact specifications.
            </p>
          </div>
          <div className="relative z-10">
            <Link to="/contact" className="bg-brand-gold text-brand-blue-dark font-bold text-lg py-4 px-10 rounded-full shadow-lg hover:bg-white hover:text-brand-blue-dark transition-all inline-block whitespace-nowrap transform hover:scale-105">
              Get Custom Quote
            </Link>
          </div>
        </motion.div>

        {/* FAQ */}
        <div className="mt-16 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-brand-blue-dark mb-8 text-center">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {faqData.map((faq, idx) => (
              <FaqItem key={idx} {...faq} idx={idx} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
