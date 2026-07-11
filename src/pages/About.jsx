import React from 'react';
import { motion } from 'framer-motion';
import { Clock, ShieldCheck, Sparkles, Users, Target, Heart, Award, MapPin, ChevronRight } from 'lucide-react';

const values = [
  {
    icon: <Clock size={32} className="text-brand-gold" />,
    title: "Absolute Punctuality",
    desc: "Time is valuable. Our professional Mumbaikar staff arrives strictly on schedule, ensuring your day goes exactly as planned."
  },
  {
    icon: <Sparkles size={32} className="text-brand-mint" />,
    title: "Professional Manners",
    desc: "Our team is rigorously trained not only in deep cleaning techniques but in polite, respectful conduct within your private spaces."
  },
  {
    icon: <ShieldCheck size={32} className="text-brand-blue" />,
    title: "Strict Quality Control",
    desc: "We don't cut corners, we clean them. Every job is supervised and cross-checked to meet our premium standards."
  }
];

const milestones = [
  { year: '2019', event: 'SS Enterprises founded in Ghatkopar West with a single van and a vision.' },
  { year: '2020', event: 'Expanded services across Mumbai despite the pandemic, serving essential cleaning needs.' },
  { year: '2021', event: 'Grew to a team of 15 trained professionals and introduced eco-friendly cleaning products.' },
  { year: '2023', event: 'Completed 500+ projects, became one of the top-rated cleaning services in Mumbai.' },
  { year: '2025', event: 'Launched specialized post-construction and commercial cleaning divisions.' },
];

const teamMembers = [
  { name: 'Rajesh Sharma', role: 'Founder & CEO', initials: 'RS' },
  { name: 'Priya Patel', role: 'Operations Manager', initials: 'PP' },
  { name: 'Vikram Singh', role: 'Head of Training', initials: 'VS' },
  { name: 'Anita Desai', role: 'Quality Supervisor', initials: 'AD' },
];

export default function About() {
  return (
    <div className="bg-white min-h-screen pt-12 pb-24 relative z-10">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className="mb-16">
          <motion.p 
            className="text-brand-mint font-bold tracking-widest uppercase mb-2"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            &gt; About Us
          </motion.p>
          <motion.h1 
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-blue-dark max-w-3xl leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Let Us Handle the Mess, You Enjoy the Clean
          </motion.h1>
        </div>

        {/* Asymmetric Collage */}
        <div className="flex flex-col lg:flex-row gap-12 items-center mb-24">
          <div className="flex-1 w-full relative">
            <div className="relative h-[600px] w-full flex items-center justify-center">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border-[20px] border-gray-100 rounded-full z-0"></div>
              
              <motion.div 
                className="absolute top-10 left-0 w-64 h-64 rounded-full overflow-hidden border-8 border-white shadow-2xl z-10"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                whileHover={{ y: -10 }}
              >
                <img src="./images/cleaner.jpg" alt="Team at work" className="w-full h-full object-cover" />
              </motion.div>
              
              <motion.div 
                className="absolute bottom-10 right-0 w-80 h-80 rounded-full overflow-hidden border-8 border-white shadow-2xl z-20"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                whileHover={{ y: -10 }}
              >
                <img src="./images/upholstery.jpg" alt="Detail cleaning" className="w-full h-full object-cover" />
              </motion.div>

              <motion.div 
                className="absolute top-1/3 right-1/4 w-32 h-32 rounded-full overflow-hidden border-4 border-brand-gold shadow-lg z-30"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1, rotate: 360 }}
                transition={{ opacity: { duration: 0.6, delay: 0.6 }, scale: { duration: 0.6, delay: 0.6 }, rotate: { repeat: Infinity, duration: 20, ease: "linear" } }}
              >
                <img src="./images/bathroom.jpg" alt="Equipment" className="w-full h-full object-cover" />
              </motion.div>
            </div>
          </div>
          
          <motion.div 
            className="flex-1"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h2 className="text-3xl font-bold text-brand-blue-dark mb-6">Redefining Cleanliness in Mumbai</h2>
            <p className="text-gray-600 mb-6 text-lg">
              SS Enterprises was founded with a single mission: to provide unparalleled deep cleaning services that transform spaces and elevate living standards. Based in Ghatkopar West, we have grown to become Mumbai's most trusted name in premium cleaning.
            </p>
            <p className="text-gray-600 mb-8 text-lg">
              Deep cleaning services go beyond regular maintenance cleaning to tackle areas that are often overlooked, such as baseboards, behind appliances, inside cabinets, and other hard-to-reach places. We believe that true cleanliness meets perfection.
            </p>
            
            <div className="bg-brand-blue/5 p-6 rounded-2xl border border-brand-blue/10 flex items-center gap-6">
              <div className="w-16 h-16 bg-brand-gold rounded-full flex items-center justify-center font-black text-2xl text-white">
                5+
              </div>
              <div>
                <p className="font-bold text-brand-blue-dark text-xl">Years of Excellence</p>
                <p className="text-gray-600">Serving hundreds of happy families and businesses.</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <motion.div
            className="bg-brand-blue text-white p-10 rounded-3xl relative overflow-hidden"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-2xl"></div>
            <Target size={36} className="text-brand-gold mb-6" />
            <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
            <p className="text-blue-100 leading-relaxed">
              To deliver exceptional deep cleaning solutions that enhance the health, comfort, and beauty of every space we touch. We strive to set the gold standard for cleanliness in Mumbai through innovation, integrity, and unwavering attention to detail.
            </p>
          </motion.div>
          <motion.div
            className="bg-brand-gold/10 border border-brand-gold/20 text-brand-blue-dark p-10 rounded-3xl relative overflow-hidden"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-gold/10 rounded-full blur-2xl"></div>
            <Heart size={36} className="text-brand-gold mb-6" />
            <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
            <p className="text-gray-700 leading-relaxed">
              To be Mumbai's most beloved cleaning service — known not just for spotless results, but for the care and respect we show every home, every client, and every member of our team.
            </p>
          </motion.div>
        </div>

        {/* Our Journey Timeline */}
        <div className="mb-24">
          <h2 className="text-3xl font-bold text-brand-blue-dark mb-12 text-center">Our Journey</h2>
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-brand-mint/30"></div>
            {milestones.map((m, idx) => (
              <motion.div
                key={idx}
                className="flex items-start gap-6 pl-0 relative mb-10 last:mb-0"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="relative z-10 w-16 h-16 bg-white border-2 border-brand-mint rounded-full flex items-center justify-center font-black text-brand-mint shrink-0">
                  {m.year}
                </div>
                <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100 flex-1">
                  <p className="text-gray-700">{m.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Core Values */}
        <div className="mb-24">
          <h2 className="text-3xl font-bold text-brand-blue-dark mb-12 text-center">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, idx) => (
              <motion.div 
                key={idx}
                className="bg-gray-50 border border-gray-100 p-8 rounded-3xl shadow-sm hover:shadow-xl transition-shadow"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                whileHover={{ y: -5 }}
              >
                <div className="bg-white w-16 h-16 rounded-2xl shadow-sm flex items-center justify-center mb-6">
                  {value.icon}
                </div>
                <h3 className="text-2xl font-bold text-brand-blue-dark mb-4">{value.title}</h3>
                <p className="text-gray-600">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Our Team */}
        <div>
          <h2 className="text-3xl font-bold text-brand-blue-dark mb-4 text-center">Meet Our Leadership</h2>
          <p className="text-gray-600 text-center mb-12 max-w-xl mx-auto">A dedicated team committed to making Mumbai cleaner, one home at a time.</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {teamMembers.map((member, idx) => (
              <motion.div
                key={idx}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="w-24 h-24 mx-auto bg-gradient-to-br from-brand-blue to-brand-mint rounded-full flex items-center justify-center text-white text-2xl font-bold mb-4 shadow-lg">
                  {member.initials}
                </div>
                <h4 className="font-bold text-brand-blue-dark">{member.name}</h4>
                <p className="text-sm text-gray-500">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Service Area */}
        <motion.div
          className="mt-24 bg-gray-50 border border-gray-100 p-8 md:p-12 rounded-3xl text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <MapPin size={32} className="text-brand-mint mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-brand-blue-dark mb-4">We Cover All of Mumbai</h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            From Ghatkopar to Bandra, Andheri to Thane — our team travels across Mumbai to deliver premium cleaning services. 
            Contact us to check if we cover your area.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {['Ghatkopar', 'Vikhroli', 'Powai', 'Kanjurmarg', 'Bhandup', 'Mulund', 'Nahur', 'Thane'].map((area, i) => (
              <span key={i} className="bg-white px-4 py-2 rounded-full text-sm font-medium text-brand-blue border border-brand-blue/20 shadow-sm">
                {area}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
