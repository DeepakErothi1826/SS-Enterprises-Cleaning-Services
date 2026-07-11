import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Star, Shield, Clock, Users, Award, Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  { title: 'Carpet & Upholstery Cleaning', icon: '🛋️' },
  { title: 'Regular Domestic Cleaning', icon: '🏠' },
  { title: 'Window Washing Wizards', icon: '🪟' },
  { title: 'After Building Cleaning', icon: '🏗️' },
  { title: 'Post-Construction Cleaning', icon: '🚧' },
  { title: 'Bathroom Deep Cleaning', icon: '🚿' },
  { title: 'Kitchen Deep Cleaning', icon: '🍳' },
  { title: 'Office & Commercial Cleaning', icon: '🏢' },
];

const testimonials = [
  { name: 'Neha Dongre', text: 'Absolutely brilliant service. The team was professional, punctual, and left my home sparkling clean!', rating: 5 },
  { name: 'Jyotsana Sarvankar', text: 'Highly recommend SS Enterprises for deep cleaning. They removed tough stains from my sofa that I thought were permanent.', rating: 5 },
  { name: 'Om Prakash Sabu', text: 'Very thorough and efficient. Great value for the price and the staff is very polite.', rating: 5 },
  { name: 'Krupa Thakker', text: 'Best cleaning service in Ghatkopar! They didn\'t cut any corners and paid attention to every detail.', rating: 5 },
];

const stats = [
  { icon: Users, value: '500+', label: 'Happy Families' },
  { icon: Star, value: '4.9', label: 'Google Rating' },
  { icon: Award, value: '5+', label: 'Years of Excellence' },
  { icon: Shield, value: '100%', label: 'Satisfaction Pledge' },
];

const steps = [
  { step: '01', title: 'Book Online', desc: 'Choose your service, pick a time slot, and book in seconds.' },
  { step: '02', title: 'We Arrive', desc: 'Our trained team arrives on time with all equipment & eco-friendly products.' },
  { step: '03', title: 'Deep Clean', desc: 'We meticulously clean every corner using proven techniques.' },
  { step: '04', title: 'You Inspect', desc: 'Walk through with our supervisor. We clean until you\'re 100% satisfied.' },
];

export default function Home() {
  return (
    <div className="bg-transparent">
      {/* Hero Section */}
      <section className="relative pt-20 pb-40 overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <motion.div 
              className="flex-1"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-7xl font-extrabold text-brand-blue-dark leading-tight mb-6">
                Cleaning with <span className="text-brand-mint">Care</span>,<br/>Every Time
              </h1>
              <p className="text-lg text-gray-700 mb-8 max-w-lg">
                Premium deep cleaning services for homes and offices in Mumbai. We go beyond regular maintenance to tackle the areas that are often overlooked.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="bg-brand-blue text-white font-bold py-3 px-8 rounded-full shadow-lg hover:bg-brand-blue-dark hover:shadow-xl transition-all">
                  Book Now
                </Link>
                <Link to="/services" className="bg-white text-brand-blue border-2 border-brand-blue font-bold py-3 px-8 rounded-full shadow-lg hover:bg-gray-50 transition-all">
                  Our Services
                </Link>
              </div>
            </motion.div>
            
            <motion.div 
              className="flex-1 relative"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative w-full h-[500px] flex justify-center items-center">
                <div className="absolute inset-0 bg-brand-gold/20 rounded-full blur-3xl transform -translate-y-10"></div>
                <img 
                  src="./images/cleaner.jpg" 
                  alt="Professional Cleaner" 
                  className="relative z-10 w-full max-w-md object-cover rounded-3xl shadow-2xl border-4 border-white"
                />
                
                <motion.div 
                  className="absolute bottom-10 -left-10 bg-white p-4 rounded-xl shadow-xl flex items-center gap-3 z-20"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                >
                  <div className="bg-green-100 p-2 rounded-full">
                    <CheckCircle className="text-green-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-bold uppercase">Google Rating</p>
                    <p className="font-bold text-brand-blue-dark">4.9/5 (234+ Reviews)</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
        
        <div className="absolute bottom-0 left-0 w-full h-32 bg-white clip-cloud-bottom transform translate-y-1"></div>
      </section>

      {/* Stats Counter */}
      <section className="bg-white pt-8 pb-16 relative z-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {stats.map((item, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="w-14 h-14 bg-brand-blue/5 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <item.icon size={28} className="text-brand-mint" />
                </div>
                <div className="text-3xl font-black text-brand-blue-dark">{item.value}</div>
                <div className="text-sm text-gray-500 font-medium">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gray-50 py-20 relative z-10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-brand-mint font-bold uppercase tracking-wider mb-2">Process</h3>
            <h2 className="text-4xl font-bold text-brand-blue-dark">How It Works</h2>
            <p className="text-gray-600 max-w-2xl mx-auto mt-4">Getting a sparkling clean space is just four simple steps away.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {steps.map((s, index) => (
              <motion.div
                key={index}
                className="text-center relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-[60%] w-full h-0.5 border-t-2 border-dashed border-brand-mint/40" />
                )}
                <div className="w-20 h-20 bg-brand-blue text-white rounded-full flex items-center justify-center mx-auto mb-5 text-2xl font-black shadow-lg relative z-10">
                  {s.step}
                </div>
                <h4 className="text-xl font-bold text-brand-blue-dark mb-2">{s.title}</h4>
                <p className="text-gray-600 text-sm">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Sneak Peek */}
      <section className="bg-white py-20 relative z-10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-brand-mint font-bold uppercase tracking-wider mb-2">Services</h3>
            <h2 className="text-4xl font-bold text-brand-blue-dark">We Provide Service For You</h2>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6 mb-16">
            {services.map((service, index) => (
              <motion.div 
                key={index}
                className="bg-gray-50 border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col items-center justify-center text-center w-48 h-48"
                whileHover={{ scale: 1.05, y: -10 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h4 className="font-bold text-brand-blue-dark">{service.title}</h4>
              </motion.div>
            ))}
          </div>

          {/* Why Choose Us */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <h3 className="text-brand-mint font-bold uppercase tracking-wider mb-2">Why Choose Us</h3>
              <h2 className="text-4xl font-bold text-brand-blue-dark">What Sets SS Enterprises Apart</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <motion.div
                className="bg-gray-50 p-8 rounded-2xl border border-gray-100"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                <div className="w-14 h-14 bg-brand-blue/10 rounded-xl flex items-center justify-center mb-5">
                  <Clock size={28} className="text-brand-blue" />
                </div>
                <h4 className="text-xl font-bold text-brand-blue-dark mb-3">Trained & Certified Staff</h4>
                <p className="text-gray-600">Every team member undergoes rigorous training in modern cleaning techniques, safety protocols, and customer etiquette before stepping into your home.</p>
              </motion.div>
              <motion.div
                className="bg-gray-50 p-8 rounded-2xl border border-gray-100"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <div className="w-14 h-14 bg-brand-mint/10 rounded-xl flex items-center justify-center mb-5">
                  <Sparkles size={28} className="text-brand-mint" />
                </div>
                <h4 className="text-xl font-bold text-brand-blue-dark mb-3">Eco-Friendly Products</h4>
                <p className="text-gray-600">We use eco-friendly, non-toxic cleaning solutions that are safe for your family, pets, and the environment — without compromising on cleaning power.</p>
              </motion.div>
              <motion.div
                className="bg-gray-50 p-8 rounded-2xl border border-gray-100"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <div className="w-14 h-14 bg-brand-gold/10 rounded-xl flex items-center justify-center mb-5">
                  <Shield size={28} className="text-brand-gold" />
                </div>
                <h4 className="text-xl font-bold text-brand-blue-dark mb-3">100% Satisfaction Guarantee</h4>
                <p className="text-gray-600">If you're not delighted with any area, we'll re-clean it for free. Our supervisor personally inspects every job before we consider it complete.</p>
              </motion.div>
            </div>
          </div>
          
          {/* Promo Banner */}
          <motion.div 
            className="bg-brand-blue rounded-3xl p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between shadow-2xl relative overflow-hidden"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
            
            <div className="max-w-xl relative z-10 mb-8 md:mb-0">
              <h3 className="text-3xl md:text-4xl font-bold mb-4">Carpet & Upholstery Cleaning</h3>
              <p className="text-blue-100 mb-6">Recover 100% of your initial deposit with our letting agents approved checklist. We supply all materials, equipment with free oven clean included & 72h Guarantee.</p>
              <div className="flex items-center gap-4 flex-wrap">
                <div className="bg-brand-gold text-brand-blue-dark font-black text-3xl py-2 px-6 rounded-xl shadow-inner">
                  ₹300<span className="text-sm font-normal block">From start</span>
                </div>
                <Link to="/contact" className="bg-white text-brand-blue font-bold py-3 px-8 rounded-full hover:bg-gray-100 transition-colors">
                  Learn More
                </Link>
              </div>
            </div>
            
            <div className="relative z-10 w-full md:w-1/3">
              <img 
                src="./images/promo.jpg" 
                alt="Cleaning Promo" 
                className="w-full h-64 object-cover rounded-2xl shadow-lg border-4 border-brand-blue-light"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gray-50 py-24 relative z-10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-brand-blue-dark mb-4">What Our Clients Say</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Don't just take our word for it. Read what our satisfied customers in Mumbai have to say about our premium cleaning services.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div 
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex text-brand-gold mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => <Star key={i} fill="currentColor" size={20} />)}
                </div>
                <p className="text-gray-700 italic mb-6">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-mint/20 text-brand-blue-dark font-bold rounded-full flex items-center justify-center text-xl">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-blue-dark">{testimonial.name}</h4>
                    <p className="text-xs text-gray-500">Verified Client</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-white pt-20 pb-24 relative z-10">
        <div className="container mx-auto px-4">
          <motion.div
            className="bg-gradient-to-br from-brand-blue-dark to-brand-blue rounded-3xl p-12 md:p-16 text-center text-white shadow-2xl relative overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="absolute -top-16 -right-16 w-48 h-48 bg-brand-gold/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-brand-mint/10 rounded-full blur-3xl"></div>
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-extrabold mb-6">Ready for a Spotless Home?</h2>
              <p className="text-blue-200 text-lg mb-10 max-w-xl mx-auto">
                Book your premium cleaning session today and experience the SS Enterprises difference. We serve all across Mumbai.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/contact" className="bg-brand-gold text-brand-blue-dark font-bold text-lg py-4 px-10 rounded-full shadow-lg hover:bg-white hover:text-brand-blue-dark transition-all inline-flex items-center gap-2">
                  Book Now <ArrowRight size={20} />
                </Link>
                <a href="tel:+919876543210" className="border-2 border-white/40 text-white font-bold text-lg py-4 px-10 rounded-full hover:bg-white/10 transition-all">
                  Call +91 98765 43210
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
