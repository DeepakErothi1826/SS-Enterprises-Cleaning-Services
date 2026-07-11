import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, ChevronDown, CheckCircle } from 'lucide-react';

const faqData = [
  { question: "How do I book a service?", answer: "You can book by filling the form on this page, calling us directly at +91 98765 43210, or emailing us at info@ssenterprises.com. We'll confirm your slot within 2 hours during business hours." },
  { question: "What is your cancellation policy?", answer: "You can cancel or reschedule up to 12 hours before your appointment at no charge. Late cancellations may incur a small fee." },
  { question: "Do you offer recurring cleaning schedules?", answer: "Yes! We offer weekly, bi-weekly, and monthly maintenance plans at discounted rates. Contact us for a custom quote." },
  { question: "How do I pay?", answer: "We accept cash, UPI (Google Pay, PhonePe, Paytm), bank transfers, and credit/debit cards. Payment is due upon completion of the service." },
];

const FaqItem = ({ question, answer, idx }) => {
  const [open, setOpen] = React.useState(false);
  return (
    <motion.div
      className="border border-gray-200 rounded-xl overflow-hidden"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: idx * 0.05 }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-4 text-left font-bold text-brand-blue-dark bg-white hover:bg-gray-50 transition-colors"
      >
        {question}
        <ChevronDown size={18} className={`transition-transform shrink-0 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <div className="px-4 pb-4 text-gray-600 text-sm">{answer}</div>}
    </motion.div>
  );
};

export default function Contact() {
  return (
    <div className="bg-gray-50 min-h-screen pt-12 pb-24 relative z-10">
      <div className="container mx-auto px-4">
        
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.p 
            className="text-brand-mint font-bold tracking-widest uppercase mb-2"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            &gt; Contact Us
          </motion.p>
          <motion.h1 
            className="text-4xl md:text-5xl font-extrabold text-brand-blue-dark mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Let's Make Your Space Shine
          </motion.h1>
          <motion.p 
            className="text-gray-600 text-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Ready for a premium cleaning experience? Reach out to us for bookings, custom quotes, or any inquiries. We're here to help you in Mumbai.
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto">
          
          {/* Contact Info & Map */}
          <motion.div 
            className="flex-1 flex flex-col gap-8"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 flex-grow">
              <h3 className="text-2xl font-bold text-brand-blue-dark mb-8">Get In Touch</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-blue/10 text-brand-blue rounded-full flex items-center justify-center shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Office Location</h4>
                    <p className="text-gray-600">Shop no.8, Bal Vikas Mandal,<br/>Sainath Nagar Rd, near Hanuman Mandir,<br/>Indira Nagar, Ghatkopar West,<br/>Mumbai, Maharashtra 400086</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-gold/20 text-brand-gold rounded-full flex items-center justify-center shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Phone Number</h4>
                    <p className="text-gray-600">+91 98765 43210</p>
                    <p className="text-gray-500 text-sm">Available Mon-Sat, 8 AM - 8 PM</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-mint/20 text-brand-mint rounded-full flex items-center justify-center shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Email Address</h4>
                    <p className="text-gray-600">info@ssenterprises.com</p>
                    <p className="text-gray-500 text-sm">We reply within 24 hours</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Working Hours</h4>
                    <p className="text-gray-600">Mon - Sat: 8:00 AM - 8:00 PM<br/>Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Proof */}
            <div className="bg-white p-6 rounded-3xl shadow-lg border border-gray-100">
              <h4 className="font-bold text-brand-blue-dark mb-4">Quick Connect</h4>
              <div className="flex gap-3">
                <a href="#" className="flex-1 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-2xl p-4 text-center transition-colors">
                  <MessageCircle size={24} className="mx-auto mb-1" />
                  <span className="text-xs font-bold block">WhatsApp</span>
                </a>
                <a href="tel:+919876543210" className="flex-1 bg-green-50 hover:bg-green-100 text-green-600 rounded-2xl p-4 text-center transition-colors">
                  <Phone size={24} className="mx-auto mb-1" />
                  <span className="text-xs font-bold block">Call Now</span>
                </a>
                <a href="mailto:info@ssenterprises.com" className="flex-1 bg-purple-50 hover:bg-purple-100 text-purple-600 rounded-2xl p-4 text-center transition-colors">
                  <Send size={24} className="mx-auto mb-1" />
                  <span className="text-xs font-bold block">Email</span>
                </a>
              </div>
            </div>
            
            {/* Embedded Map */}
            <div className="h-64 rounded-3xl overflow-hidden shadow-lg border border-gray-100">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15082.903064663369!2d72.90564619999999!3d19.0757917!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c638e4a1a0df%3A0xc3b6e8284534a6e8!2sGhatkopar%20West%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Map"
              ></iframe>
            </div>
          </motion.div>

          {/* Lead Form */}
          <motion.div 
            className="flex-1"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100">
              <h3 className="text-3xl font-bold text-brand-blue-dark mb-2">Request a Free Quote</h3>
              <p className="text-gray-500 mb-8">Fill out the form below and we'll get back to you within 24 hours.</p>
              
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2" htmlFor="name">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-mint focus:bg-white transition-all"
                    placeholder="John Doe"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2" htmlFor="phone">Phone Number</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-mint focus:bg-white transition-all"
                      placeholder="+91"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2" htmlFor="suburb">Mumbai Suburb</label>
                    <input 
                      type="text" 
                      id="suburb" 
                      className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-mint focus:bg-white transition-all"
                      placeholder="e.g., Ghatkopar West"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2" htmlFor="email">Email (Optional)</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-mint focus:bg-white transition-all"
                    placeholder="john@example.com"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2" htmlFor="service">Service Required</label>
                    <select 
                      id="service" 
                      className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-mint focus:bg-white transition-all appearance-none"
                    >
                      <option value="">Select a service</option>
                      <option value="carpet">Carpet & Upholstery</option>
                      <option value="domestic">Full Home Deep Cleaning</option>
                      <option value="window">Window Washing</option>
                      <option value="kitchen">Kitchen Deep Cleaning</option>
                      <option value="bathroom">Bathroom Deep Cleaning</option>
                      <option value="post-construction">Post-Construction</option>
                      <option value="office">Office & Commercial</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2" htmlFor="sqft">Approx. Sq Ft</label>
                    <input 
                      type="text" 
                      id="sqft" 
                      className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-mint focus:bg-white transition-all"
                      placeholder="e.g., 1200"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2" htmlFor="preferredDate">Preferred Date</label>
                  <input 
                    type="date" 
                    id="preferredDate" 
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-mint focus:bg-white transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2" htmlFor="message">Additional Details</label>
                  <textarea 
                    id="message" 
                    rows="4"
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-mint focus:bg-white transition-all resize-none"
                    placeholder="Tell us more about what needs cleaning..."
                  ></textarea>
                </div>
                
                <button 
                  type="submit" 
                  className="w-full bg-brand-gold text-brand-blue-dark font-black text-lg py-4 rounded-xl shadow-lg hover:bg-brand-blue hover:text-white transition-colors mt-4"
                >
                  Send Request
                </button>
              </form>
            </div>
          </motion.div>
          
        </div>

        {/* Service Areas */}
        <motion.div
          className="mt-20 bg-white p-8 md:p-12 rounded-3xl shadow-lg border border-gray-100 max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <MapPin size={36} className="text-brand-mint mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-brand-blue-dark mb-4">We Cover the Following Areas</h3>
          <p className="text-gray-600 mb-6">Our team travels across Mumbai to deliver premium cleaning. Currently serving:</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-2xl mx-auto">
            {['Ghatkopar West', 'Ghatkopar East', 'Vikhroli', 'Powai', 'Kanjurmarg', 'Bhandup', 'Mulund', 'Nahur', 'Thane West', 'Dombivli'].map((area, i) => (
              <div key={i} className="flex items-center gap-2 bg-gray-50 px-4 py-3 rounded-xl border border-gray-100">
                <CheckCircle size={16} className="text-green-500 shrink-0" />
                <span className="text-sm font-medium text-gray-700">{area}</span>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-6">Don't see your area? Contact us anyway — we're expanding rapidly!</p>
        </motion.div>

        {/* FAQ */}
        <div className="mt-16 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-brand-blue-dark mb-8 text-center">Quick Answers</h2>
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
