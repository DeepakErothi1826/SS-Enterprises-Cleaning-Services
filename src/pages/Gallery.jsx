import React from 'react';
import { motion } from 'framer-motion';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import { Maximize2, Star, Sofa, Building2, Bath, UtensilsCrossed, Milestone } from 'lucide-react';

const galleryImages = [
  "./images/upholstery.jpg",
  "./images/bathroom.jpg",
  "./images/cleaner.jpg",
  "./images/windows.jpg",
  "./images/construction.jpg",
  "./images/promo.jpg",
  "./images/living-room.jpg",
  "./images/clean-home.jpg",
  "./images/interior.jpg",
  "./images/gallery-10.jpg",
  "./images/gallery-11.jpg",
  "./images/gallery-12.jpg",
  "./images/gallery-13.jpg",
  "./images/gallery-14.jpg",
  "./images/gallery-15.jpg",
];

const categories = [
  { icon: Sofa, label: 'Sofa & Upholstery', color: 'bg-blue-100 text-blue-600' },
  { icon: Building2, label: 'Full Home', color: 'bg-green-100 text-green-600' },
  { icon: Bath, label: 'Bathroom', color: 'bg-purple-100 text-purple-600' },
  { icon: UtensilsCrossed, label: 'Kitchen', color: 'bg-orange-100 text-orange-600' },
  { icon: Milestone, label: 'Post-Construction', color: 'bg-red-100 text-red-600' },
];

const results = [
  { metric: '500+', label: 'Projects Completed', desc: 'Across Mumbai suburbs' },
  { metric: '98%', label: 'Client Satisfaction', desc: 'Based on post-service surveys' },
  { metric: '4.9', label: 'Average Rating', desc: 'On Google & Justdial' },
  { metric: '60M+', label: 'Sq Ft Cleaned', desc: 'And counting every month' },
];

const galleryTestimonials = [
  { name: 'Rohan Mehta', project: 'Full Home Deep Cleaning - Powai', text: 'The transformation was incredible. Our 3BHK looked like a brand new home. The before/after photos say it all!', rating: 5 },
  { name: 'Sneha Kulkarni', project: 'Sofa Deep Cleaning - Chembur', text: 'Our 5-year-old sofa looked brand new after their treatment. Removed pet stains and odors completely.', rating: 5 },
  { name: 'Amit Desai', project: 'Kitchen Deep Cleaning - Mulund', text: 'The kitchen looks like it was just installed. They removed years of grease and grime that I thought was permanent.', rating: 5 },
  { name: 'Priya Sharma', project: 'Bathroom Deep Cleaning - Thane', text: 'Sparkling clean bathrooms! They worked magic on the grout and tiles. Highly professional team.', rating: 5 },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = React.useState(null);

  return (
    <div className="bg-white min-h-screen pt-12 pb-24 relative z-10">
      <div className="container mx-auto px-4">
        
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.p 
            className="text-brand-mint font-bold tracking-widest uppercase mb-2"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            &gt; Our Portfolio
          </motion.p>
          <motion.h1 
            className="text-4xl md:text-5xl font-extrabold text-brand-blue-dark mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            The SS Enterprises Transformation
          </motion.h1>
          <motion.p 
            className="text-gray-600 text-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Witness the dramatic results of our premium deep cleaning services. Drag the slider below to see a real transformation in Mumbai.
          </motion.p>
        </div>

        {/* Results Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {results.map((r, idx) => (
            <motion.div
              key={idx}
              className="bg-gray-50 rounded-2xl p-6 text-center border border-gray-100"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="text-3xl font-black text-brand-mint mb-1">{r.metric}</div>
              <div className="font-bold text-brand-blue-dark text-sm">{r.label}</div>
              <div className="text-xs text-gray-500 mt-1">{r.desc}</div>
            </motion.div>
          ))}
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setActiveCategory(activeCategory === idx ? null : idx)}
              className={`flex items-center gap-2 px-5 py-3 rounded-full text-sm font-bold transition-all border ${
                activeCategory === idx
                  ? 'bg-brand-blue text-white border-brand-blue shadow-lg'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-brand-mint hover:text-brand-mint'
              }`}
            >
              <cat.icon size={18} />
              {cat.label}
            </button>
          ))}
        </div>

        {/* Interactive Before/After Showcase */}
        <motion.div 
          className="mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <div className="bg-gray-50 p-4 md:p-8 rounded-[2rem] shadow-xl border border-gray-100 max-w-5xl mx-auto">
            <h3 className="text-2xl font-bold text-center text-brand-blue-dark mb-8">Sofa Deep Cleaning - Chembur Client</h3>
            <BeforeAfterSlider 
              beforeImage="./images/before-sofa.jpg"
              afterImage="./images/after-sofa.jpg"
            />
          </div>
        </motion.div>

        {/* Kitchen Before/After */}
        <motion.div 
          className="mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <div className="bg-gray-50 p-4 md:p-8 rounded-[2rem] shadow-xl border border-gray-100 max-w-5xl mx-auto">
            <h3 className="text-2xl font-bold text-center text-brand-blue-dark mb-8">Kitchen Deep Cleaning - Mulund Client</h3>
            <BeforeAfterSlider 
              beforeImage="./images/before-kitchen.jpg"
              afterImage="./images/after-kitchen.jpg"
            />
          </div>
        </motion.div>

        {/* Gallery Grid */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-brand-blue-dark">Recent Completed Projects</h2>
          <p className="text-gray-500 mt-2">Click on any image to see the full transformation.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[250px]">
          {galleryImages.map((img, index) => (
            <motion.div 
              key={index}
              className={`relative rounded-2xl overflow-hidden group cursor-pointer shadow-md ${
                index === 0 || index === 3 || index === 12 ? 'md:col-span-2 lg:col-span-1 lg:row-span-2' : ''
              } ${index === 5 || index === 7 || index === 10 || index === 14 ? 'lg:col-span-2' : ''}`}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <img src={img} alt={`Gallery image ${index + 1}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-brand-blue-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                <div className="bg-white/20 p-4 rounded-full text-white transform scale-50 group-hover:scale-100 transition-transform duration-500">
                  <Maximize2 size={24} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Client Words */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-brand-blue-dark mb-12 text-center">What Our Clients Say About Our Work</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {galleryTestimonials.map((t, idx) => (
              <motion.div
                key={idx}
                className="bg-gray-50 p-8 rounded-2xl border border-gray-100"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="flex text-brand-gold mb-4">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} fill="currentColor" size={18} />)}
                </div>
                <p className="text-gray-700 italic mb-4">"{t.text}"</p>
                <div>
                  <p className="font-bold text-brand-blue-dark">{t.name}</p>
                  <p className="text-sm text-gray-500">{t.project}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
