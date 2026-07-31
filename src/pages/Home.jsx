import { motion } from 'framer-motion';
import { Star, ArrowRight, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { STATS, SERVICES, WHY_CHOOSE_US, HOW_IT_WORKS, HOME_TESTIMONIALS, COMPANY } from '../constants';
import Button from '../components/ui/Button';
import SectionTitle from '../components/ui/SectionTitle';
import { StaggerContainer, StaggerItem, FadeIn } from '../components/ui/ScrollReveal';

export default function Home() {
  return (
    <div>
      <section aria-label="Hero" className="relative min-h-screen flex items-center pt-24 pb-48 overflow-hidden bg-gradient-to-b from-brand-blue-dark/5 to-white">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-brand-mint/10 rounded-full blur-3xl" />
          <div className="absolute bottom-40 right-10 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div
              className="flex-1 text-center lg:text-left"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              <motion.p
                className="inline-block bg-brand-mint/10 text-brand-mint font-bold px-5 py-2 rounded-full text-sm tracking-wider mb-6"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                Professional House Cleaning Service in Mumbai
              </motion.p>
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-brand-blue-dark leading-[1.1] mb-6">
                Professional Cleaning{' '}
                <span className="relative">
                  <span className="text-brand-mint relative z-10">Services</span>
                  <motion.span
                    className="absolute -bottom-1 left-0 right-0 h-3 bg-brand-mint/20 rounded-full -z-0"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.6, delay: 0.6, ease: 'easeOut' }}
                    style={{ originX: 0 }}
                  />
                </span>
                <br />in Mumbai
              </h1>
              <p className="text-gray-600 text-lg md:text-xl max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed">
                Reliable, affordable, and professional cleaning solutions for homes, offices, sofas,
                carpets, mattresses, and workplaces.
              </p>
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                <a
                  href={`tel:${COMPANY.phone.replace(/\s/g, '')}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full transition-all duration-200 select-none bg-brand-gold text-brand-blue-dark font-black hover:bg-yellow-400 hover:shadow-xl active:scale-[0.97] py-4 px-10 text-lg"
                  aria-label={`Call ${COMPANY.name} now`}
                >
                  <Phone size={20} />
                  Call Now
                </a>
                <Button variant="outline" size="lg" to="/contact" aria-label="Book a cleaning service now">
                  Book a Cleaning
                </Button>
              </div>
            </motion.div>

            <motion.div
              className="flex-1 relative"
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            >
              <div className="relative flex justify-center">
                <div className="absolute inset-0 bg-brand-gold/15 rounded-full blur-3xl transform -translate-y-10 scale-110" />
                <motion.div
                  className="relative z-10 w-full max-w-lg"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <img
                    src="./images/cleaner.jpg"
                    alt={`Professional ${COMPANY.name} cleaner at work`}
                    className="w-full h-[500px] object-cover rounded-3xl shadow-2xl border-4 border-white"
                  />
                </motion.div>

                <motion.div
                  className="absolute -bottom-6 -left-4 md:left-0 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4 z-20"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                >
                  <div className="bg-green-100 p-3 rounded-full">
                    <Star className="text-green-600" fill="currentColor" size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Google Rating</p>
                    <p className="font-extrabold text-brand-blue-dark text-lg">{COMPANY.googleRating}/5 <span className="font-normal text-gray-500 text-sm">({COMPANY.googleReviews} Reviews)</span></p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full" aria-hidden="true">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
            <path d="M0 120L60 106.7C120 93.3 240 66.7 360 64C480 61.3 600 82.7 720 90.7C840 98.7 960 93.3 1080 80C1200 66.7 1320 45.3 1380 34.7L1440 24V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white" />
          </svg>
        </div>
      </section>

      <section aria-label="Company Statistics" className="bg-white py-16 relative z-10">
        <div className="container mx-auto px-4">
          <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {STATS.map((item, index) => (
              <StaggerItem key={index}>
                <div className="text-center group">
                  <div className="w-16 h-16 bg-gradient-to-br from-brand-blue/5 to-brand-mint/5 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <item.icon size={30} className="text-brand-mint" />
                  </div>
                  <div className="text-4xl font-black text-brand-blue-dark mb-1">{item.value}</div>
                  <div className="text-sm text-gray-500 font-medium">{item.label}</div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section aria-label="How It Works" className="bg-gray-50 py-24 relative z-10">
        <div className="container mx-auto px-4">
          <SectionTitle
            subtitle="Process"
            title="How It Works"
            description="Getting a sparkling clean space is just four simple steps away."
          />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-5xl mx-auto relative">
            <div className="hidden md:block absolute top-14 left-[12.5%] right-[12.5%] h-0.5 border-t-2 border-dashed border-brand-mint/40" aria-hidden="true" />

            {HOW_IT_WORKS.map((step, index) => (
              <motion.div
                key={index}
                className="text-center relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                <div className="w-20 h-20 bg-gradient-to-br from-brand-blue to-brand-blue-dark text-white rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-black shadow-lg relative z-10">
                  {step.step}
                </div>
                <h4 className="text-xl font-bold text-brand-blue-dark mb-3">{step.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed max-w-xs mx-auto">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Our Services" className="bg-white py-24 relative z-10">
        <div className="container mx-auto px-4">
          <SectionTitle
            subtitle="What We Offer"
            title="Our Premium Services"
            description="From deep cleaning to specialized treatments, we cover every corner of your space."
          />

          <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {SERVICES.map((service, index) => (
              <StaggerItem key={index}>
                <Link
                  to={`/services`}
                  className="block bg-gray-50 border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group text-center"
                  aria-label={`Learn more about ${service.title}`}
                >
                  <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm group-hover:shadow-md group-hover:scale-110 transition-all duration-300">
                    <img
                      src={service.img}
                      alt={service.title}
                      className="w-10 h-10 object-cover rounded-lg"
                    />
                  </div>
                  <h4 className="font-bold text-brand-blue-dark text-sm leading-snug group-hover:text-brand-mint transition-colors">{service.title}</h4>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <FadeIn className="text-center mt-12">
            <Button variant="secondary" size="lg" to="/services" aria-label="View all our cleaning services">
              View All Services <ArrowRight size={20} />
            </Button>
          </FadeIn>
        </div>
      </section>

      <section aria-label="Why Choose Us" className="bg-gray-50 py-24 relative z-10">
        <div className="container mx-auto px-4">
          <SectionTitle
            subtitle="Why Choose Us"
            title={`What Sets ${COMPANY.name} Apart`}
            description="We don't just clean — we transform your space with care and precision."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {WHY_CHOOSE_US.map((item, index) => {
              const colorMap = {
                blue: { bg: 'bg-brand-blue/10', text: 'text-brand-blue', gradient: 'from-brand-blue/5 to-brand-mint/5' },
                mint: { bg: 'bg-brand-mint/10', text: 'text-brand-mint', gradient: 'from-brand-mint/5 to-brand-gold/5' },
                gold: { bg: 'bg-brand-gold/10', text: 'text-brand-gold', gradient: 'from-brand-gold/5 to-brand-blue/5' },
              };
              const colors = colorMap[item.color] || colorMap.blue;

              return (
                <motion.div
                  key={index}
                  className="bg-white p-8 md:p-10 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                >
                  <div className={`w-16 h-16 ${colors.bg} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <item.icon size={32} className={colors.text} />
                  </div>
                  <h4 className="text-xl font-bold text-brand-blue-dark mb-4">{item.title}</h4>
                  <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section aria-label="Special Offer" className="bg-white py-24 relative z-10">
        <div className="container mx-auto px-4">
          <motion.div
            className="bg-gradient-to-br from-brand-blue-dark via-brand-blue to-brand-blue-light rounded-3xl p-8 md:p-14 text-white flex flex-col lg:flex-row items-center justify-between shadow-2xl relative overflow-hidden"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="absolute top-0 right-0 w-72 h-72 bg-white/5 rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/3" aria-hidden="true" />
            <div className="absolute bottom-0 left-0 w-56 h-56 bg-brand-gold/10 rounded-full blur-3xl transform -translate-x-1/3 translate-y-1/3" aria-hidden="true" />

            <div className="max-w-xl relative z-10 mb-8 lg:mb-0 text-center lg:text-left">
              <p className="text-brand-gold font-bold uppercase tracking-widest text-sm mb-3">Starting From ₹300</p>
              <h3 className="text-3xl md:text-4xl font-extrabold mb-4">Sofa & Carpet Deep Cleaning</h3>
              <p className="text-blue-200 text-lg mb-6 leading-relaxed">
                Professional deep cleaning for sofas and carpets to remove dust, allergens, and
                stubborn stains. We supply all materials and equipment, with a 72-hour re-clean guarantee.
              </p>
              <div className="flex flex-wrap items-center gap-4 justify-center lg:justify-start">
                <div className="bg-black/20 backdrop-blur-sm text-white font-black text-3xl py-3 px-8 rounded-2xl border border-white/10">
                  ₹300<span className="text-sm font-normal block opacity-80">Starting from</span>
                </div>
                <Button variant="white" size="lg" to="/contact" aria-label="Get this special offer">
                  Learn More <ArrowRight size={20} />
                </Button>
              </div>
            </div>

            <div className="relative z-10 w-full lg:w-80 shrink-0">
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src="./images/promo.jpg"
                  alt="Carpet cleaning promotional offer"
                  className="w-full h-64 object-cover rounded-2xl shadow-xl border-2 border-white/20"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <section aria-label="Client Testimonials" className="bg-gray-50 py-24 relative z-10">
        <div className="container mx-auto px-4">
          <SectionTitle
            subtitle="Testimonials"
            title="What Our Clients Say"
            description={`${COMPANY.googleRating} ★★★★★ Based on ${COMPANY.googleReviews} Google Reviews`}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {HOME_TESTIMONIALS.map((testimonial, index) => (
              <motion.div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 flex flex-col"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="flex text-brand-gold mb-4" aria-label={`${testimonial.rating} out of 5 stars`}>
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} fill="currentColor" size={18} />
                  ))}
                </div>
                <p className="text-gray-700 italic leading-relaxed mb-6 flex-1">&ldquo;{testimonial.text}&rdquo;</p>
                <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                  <div className="w-12 h-12 bg-gradient-to-br from-brand-mint to-brand-blue-dark text-white font-bold rounded-full flex items-center justify-center text-lg shrink-0">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-blue-dark text-sm">{testimonial.name}</h4>
                    <p className="text-xs text-gray-400">Verified Client</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Ready to book" className="bg-white py-24 relative z-10">
        <div className="container mx-auto px-4">
          <motion.div
            className="bg-gradient-to-br from-brand-blue-dark via-brand-blue to-brand-blue-light rounded-3xl p-10 md:p-16 text-center text-white shadow-2xl relative overflow-hidden"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-brand-gold/10 rounded-full blur-3xl" aria-hidden="true" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-brand-mint/10 rounded-full blur-3xl" aria-hidden="true" />

            <div className="relative z-10 max-w-3xl mx-auto">
              <motion.p
                className="inline-block bg-white/10 text-white px-5 py-2 rounded-full text-sm font-bold tracking-wider mb-6 backdrop-blur-sm"
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                {COMPANY.name} — {COMPANY.tagline}
              </motion.p>
              <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
                Ready for a Spotless Home?
              </h2>
              <p className="text-blue-200 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
                Book your premium cleaning session today and experience the {COMPANY.name} difference.
                We serve all across Mumbai.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button variant="cta" size="lg" to="/contact" aria-label="Book your cleaning service now">
                  Book Now <ArrowRight size={20} />
                </Button>
                <a
                  href={`tel:${COMPANY.phone}`}
                  className="inline-flex items-center gap-2 border-2 border-white/30 text-white font-bold py-4 px-8 md:px-10 rounded-full hover:bg-white/10 transition-all duration-200 text-lg"
                  aria-label={`Call us at ${COMPANY.phone}`}
                >
                  <Phone size={20} />
                  {COMPANY.phone}
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
