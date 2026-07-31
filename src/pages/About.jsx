import { motion } from 'framer-motion';
import { Clock, Sparkles, ShieldCheck, MapPin, Target, Eye, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COMPANY, ABOUT_VALUES, MILESTONES, TEAM_MEMBERS, SERVICE_AREAS_SIMPLE } from '../constants';
import SectionTitle from '../components/ui/SectionTitle';
import ScrollReveal, { FadeIn, StaggerContainer, StaggerItem } from '../components/ui/ScrollReveal';

const iconMap = {
  Clock, Sparkles, ShieldCheck,
};

const gradientPairs = [
  'from-brand-blue to-brand-blue-light',
  'from-brand-mint to-teal-400',
  'from-brand-gold to-yellow-400',
  'from-brand-blue-dark to-brand-blue',
];

export default function About() {
  return (
    <div className="bg-transparent min-h-screen">
      <section className="relative pt-20 pb-16 md:pb-24 overflow-hidden">
        <div className="container mx-auto px-4">
          <motion.p
            className="text-brand-mint font-bold tracking-widest uppercase mb-2 text-center"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            &gt; About Us
          </motion.p>
          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-blue-dark text-center leading-tight max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Let Us Handle the Mess,{' '}
            <span className="text-brand-mint">You Enjoy the Clean</span>
          </motion.h1>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="w-full lg:w-1/2">
              <div className="relative w-full aspect-square max-w-lg mx-auto">
                <motion.div
                  className="absolute top-0 left-0 w-3/5 h-3/5 rounded-full overflow-hidden border-4 border-white shadow-2xl z-10"
                  animate={{ y: [0, -12, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                >
                  <img src="./images/cleaner.jpg" alt="Professional cleaner" className="w-full h-full object-cover" />
                </motion.div>
                <motion.div
                  className="absolute bottom-0 right-0 w-3/5 h-3/5 rounded-full overflow-hidden border-4 border-white shadow-2xl z-20"
                  animate={{ y: [0, 12, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut', delay: 0.5 }}
                >
                  <img src="./images/upholstery.jpg" alt="Upholstery cleaning" className="w-full h-full object-cover" />
                </motion.div>
                <motion.div
                  className="absolute bottom-[20%] left-[15%] w-2/5 h-2/5 rounded-full overflow-hidden border-4 border-white shadow-2xl z-30"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut', delay: 1 }}
                >
                  <img src="./images/bathroom.jpg" alt="Bathroom cleaning" className="w-full h-full object-cover" />
                </motion.div>
                <motion.div
                  className="absolute -bottom-4 -right-4 bg-brand-gold rounded-2xl p-4 md:p-5 shadow-xl z-40"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                >
                  <p className="text-brand-blue-dark font-black text-xl md:text-2xl leading-none">{COMPANY.googleRating}</p>
                  <p className="text-brand-blue-dark text-xs font-bold">Google Rating</p>
                </motion.div>
              </div>
            </div>
            <div className="w-full lg:w-1/2">
              <ScrollReveal>
                <p className="text-brand-mint font-bold uppercase tracking-widest text-sm mb-2">Who We Are&nbsp;</p>
                <h2 className="text-3xl md:text-4xl font-extrabold text-brand-blue-dark mb-6">
                  Mumbai&rsquo;s Trusted Deep Cleaning Experts
                </h2>
                <p className="text-gray-600 mb-4 leading-relaxed">
                   {COMPANY.name} provides professional residential and commercial cleaning
                   solutions across Mumbai. We specialize in deep cleaning, office cleaning,
                   move-in/move-out cleaning, sofa cleaning, carpet cleaning, mattress cleaning,
                   and chair cleaning.
                </p>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Our experienced team is committed to delivering reliable, hygienic, and
                  high-quality cleaning services with complete customer satisfaction.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-brand-blue text-white font-bold py-3 px-8 rounded-full hover:bg-brand-blue-dark transition-colors shadow-lg"
                >
                  Book a Service <ArrowRight size={18} />
                </Link>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <FadeIn>
              <div className="bg-brand-blue-dark rounded-3xl p-8 md:p-10 text-white shadow-xl h-full">
                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-6">
                  <Target size={28} className="text-brand-gold" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-blue-200 leading-relaxed">
                  To redefine cleanliness standards in Mumbai by delivering premium, eco-conscious
                  deep cleaning services that restore freshness and hygiene to every space we touch,
                  while treating our clients with the respect and professionalism they deserve.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.15}>
              <div className="bg-gradient-to-br from-brand-gold to-yellow-300 rounded-3xl p-8 md:p-10 text-brand-blue-dark shadow-xl h-full">
                <div className="w-14 h-14 bg-white/30 rounded-2xl flex items-center justify-center mb-6">
                  <Eye size={28} className="text-brand-blue-dark" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                <p className="text-brand-blue-dark/80 leading-relaxed">
                   To become Mumbai&rsquo;s most recommended cleaning service by consistently exceeding
                   expectations, building lasting relationships with our clients, and contributing
                   to healthier homes and workplaces across the city.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <SectionTitle subtitle="Our Journey" title={`The ${COMPANY.name} Story`} />
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-brand-mint/30" />
            {MILESTONES.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                className="relative pl-20 pb-12 last:pb-0"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
              >
                <div className="absolute left-4 top-1 w-9 h-9 bg-brand-blue rounded-full border-4 border-brand-mint flex items-center justify-center z-10">
                  <div className="w-2 h-2 bg-brand-gold rounded-full" />
                </div>
                <span className="inline-block bg-brand-mint/10 text-brand-blue-dark font-extrabold text-sm px-4 py-1 rounded-full mb-2">
                  {milestone.year}
                </span>
                <p className="text-gray-700 leading-relaxed">{milestone.event}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <SectionTitle subtitle="Core Values" title="The Principles That Guide Us" />
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {ABOUT_VALUES.map((value) => {
              const IconComponent = iconMap[value.icon];
              return (
                <StaggerItem key={value.title}>
                  <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 h-full text-center">
                    <div className="w-16 h-16 bg-brand-blue/5 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      {IconComponent && <IconComponent size={30} className="text-brand-mint" />}
                    </div>
                    <h3 className="text-xl font-bold text-brand-blue-dark mb-3">{value.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{value.desc}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <SectionTitle subtitle="Our Team" title="Meet the People Behind the Sparkle" description="A dedicated team of professionals committed to delivering the highest standard of cleanliness." />
          <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {TEAM_MEMBERS.map((member, index) => (
              <StaggerItem key={member.name}>
                <div className="text-center">
                  <div className={`w-24 h-24 md:w-28 md:h-28 bg-gradient-to-br ${gradientPairs[index % gradientPairs.length]} rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                    <span className="text-white font-bold text-2xl md:text-3xl">{member.initials}</span>
                  </div>
                  <h4 className="font-bold text-brand-blue-dark">{member.name}</h4>
                  <p className="text-sm text-gray-500">{member.role}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="bg-brand-blue-dark py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 w-40 h-40 border-[20px] border-brand-mint rounded-full" />
          <div className="absolute bottom-10 right-10 w-60 h-60 border-[30px] border-brand-gold rounded-full" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <FadeIn>
            <div className="text-center mb-12">
              <div className="w-16 h-16 bg-brand-mint/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <MapPin size={32} className="text-brand-mint" />
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">We Cover All of Mumbai</h2>
              <p className="text-blue-200 max-w-2xl mx-auto text-lg">
                Across Mumbai, our team serves homes and businesses in every corner of the city.
                If you&rsquo;re in our service zone, we&rsquo;ll bring the sparkle to your doorstep.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.15}>
            <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
              {SERVICE_AREAS_SIMPLE.map((area) => (
                <span
                  key={area}
                  className="bg-white/10 text-white border border-white/20 px-5 py-2 rounded-full text-sm font-medium hover:bg-brand-mint hover:text-brand-blue-dark hover:border-brand-mint transition-colors"
                >
                  {area}
                </span>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
