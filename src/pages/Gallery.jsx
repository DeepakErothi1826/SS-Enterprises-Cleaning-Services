import React from 'react';
import { motion } from 'framer-motion';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import { Maximize2, Star } from 'lucide-react';
import SectionTitle from '../components/ui/SectionTitle';
import ScrollReveal, { FadeIn } from '../components/ui/ScrollReveal';
import {
  GALLERY_IMAGES,
  GALLERY_CATEGORIES,
  GALLERY_RESULTS,
  GALLERY_TESTIMONIALS,
  COMPANY,
} from '../constants';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = React.useState(null);

  return (
    <div className="bg-white min-h-screen pt-12 pb-24 relative z-10">
      <div className="container mx-auto px-4">
        <SectionTitle
          subtitle="> Our Portfolio"
          title={`The ${COMPANY.name} Transformation`}
          description="Witness the dramatic results of our premium deep cleaning services. Drag the slider below to see a real transformation in Mumbai."
        />

        <ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
            {GALLERY_RESULTS.map((r, idx) => (
              <motion.div
                key={idx}
                className="bg-gray-50 rounded-2xl p-6 text-center border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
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
        </ScrollReveal>

        <FadeIn>
          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {GALLERY_CATEGORIES.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveCategory(activeCategory === idx ? null : idx)}
                  className={`flex items-center gap-2 px-5 py-3 rounded-full text-sm font-bold transition-all border ${
                    activeCategory === idx
                      ? 'bg-brand-blue text-white border-brand-blue shadow-lg'
                      : 'bg-white text-gray-700 border-gray-200 hover:border-brand-mint hover:text-brand-mint'
                  }`}
                >
                  <Icon size={18} />
                  {cat.label}
                </button>
              );
            })}
          </div>
        </FadeIn>

        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="bg-gray-50 p-4 md:p-8 rounded-[2rem] shadow-xl border border-gray-100 max-w-5xl mx-auto">
            <h3 className="text-2xl font-bold text-center text-brand-blue-dark mb-8">
              Sofa Cleaning Transformation
            </h3>
            <BeforeAfterSlider
              beforeImage="./images/before-sofa.jpg"
              afterImage="./images/after-sofa.jpg"
              alt="Sofa deep cleaning before and after comparison"
            />
          </div>
        </motion.div>

        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <div className="bg-gray-50 p-4 md:p-8 rounded-[2rem] shadow-xl border border-gray-100 max-w-5xl mx-auto">
            <h3 className="text-2xl font-bold text-center text-brand-blue-dark mb-8">
              Home Deep Cleaning Transformation
            </h3>
            <BeforeAfterSlider
              beforeImage="./images/before-kitchen.jpg"
              afterImage="./images/after-kitchen.jpg"
              alt="Kitchen deep cleaning before and after comparison"
            />
          </div>
        </motion.div>

        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-brand-blue-dark">Recent Completed Projects</h2>
          <p className="text-gray-500 mt-2">Hover over any image to preview the transformation.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[250px]">
          {GALLERY_IMAGES.map((img, index) => (
            <motion.div
              key={index}
              className={`relative rounded-2xl overflow-hidden group cursor-pointer shadow-md ${
                index === 0 || index === 3 || index === 12
                  ? 'md:col-span-2 lg:col-span-1 lg:row-span-2'
                  : ''
              } ${index === 5 || index === 7 || index === 10 || index === 14 ? 'lg:col-span-2' : ''}`}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <img
                src={img}
                alt={`${COMPANY.name} project ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-brand-blue-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                <div className="bg-white/20 p-4 rounded-full text-white transform scale-50 group-hover:scale-100 transition-transform duration-500">
                  <Maximize2 size={24} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20">
          <h2 className="text-3xl font-bold text-brand-blue-dark mb-12 text-center">
            What Our Clients Say About Our Work
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {GALLERY_TESTIMONIALS.map((t, idx) => (
              <motion.div
                key={idx}
                className="bg-gray-50 p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="flex text-brand-gold mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} fill="currentColor" size={18} />
                  ))}
                </div>
                <p className="text-gray-700 italic mb-4">&ldquo;{t.text}&rdquo;</p>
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
