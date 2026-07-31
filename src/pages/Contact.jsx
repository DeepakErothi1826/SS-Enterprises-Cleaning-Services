import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin, Phone, Clock, MessageCircle, Send,
  ChevronDown, CheckCircle, ArrowRight
} from 'lucide-react';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Textarea from '../components/ui/Textarea';
import ScrollReveal from '../components/ui/ScrollReveal';
import useFormValidation, { validators } from '../hooks/useFormValidation';
import { COMPANY, FAQ_CONTACT, SERVICE_AREAS } from '../constants';

const contactFields = [
  { name: 'name', validation: [validators.required] },
  { name: 'phone', validation: [validators.required, validators.phone] },
  { name: 'suburb', validation: [validators.required] },
  { name: 'email', validation: [validators.email] },
  { name: 'service' },
  { name: 'sqft' },
  { name: 'preferredDate' },
  { name: 'details' },
];

const serviceOptions = [
  { value: 'Deep Cleaning', label: 'Deep Cleaning' },
  { value: 'Standard Home Cleaning', label: 'Standard Home Cleaning' },
  { value: 'Office & Workplace Cleaning', label: 'Office & Workplace Cleaning' },
  { value: 'Move-In Cleaning', label: 'Move-In Cleaning' },
  { value: 'Move-Out Cleaning', label: 'Move-Out Cleaning' },
  { value: 'Sofa Cleaning', label: 'Sofa Cleaning' },
  { value: 'Carpet Cleaning', label: 'Carpet Cleaning' },
  { value: 'Mattress Cleaning', label: 'Mattress Cleaning' },
  { value: 'Chair Cleaning', label: 'Chair Cleaning' },
  { value: 'Other', label: 'Other' },
];

const contactDetails = [
  { icon: MapPin, label: 'Office Location', value: COMPANY.address.full, bg: 'bg-brand-blue/10', color: 'text-brand-blue' },
  { icon: Phone, label: 'Phone Number', value: COMPANY.phone, sub: 'Open • Closes 8:00 PM', bg: 'bg-brand-gold/20', color: 'text-brand-gold' },
  { icon: Clock, label: 'Working Hours', value: COMPANY.hours, bg: 'bg-purple-100', color: 'text-purple-600' },
];

const quickLinks = [
  { icon: MessageCircle, label: 'WhatsApp', href: `https://wa.me/${COMPANY.phone.replace(/[\s+]/g, '')}`, bg: 'bg-blue-50 hover:bg-blue-100', color: 'text-blue-600' },
  { icon: Phone, label: 'Call Now', href: `tel:${COMPANY.phone.replace(/\s/g, '')}`, bg: 'bg-green-50 hover:bg-green-100', color: 'text-green-600' },
];

function FaqItem({ question, answer, idx }) {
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
        aria-expanded={open}
      >
        {question}
        <ChevronDown size={20} className={`transition-transform shrink-0 ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 text-gray-600">{answer}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function ContactCard({ icon: Icon, label, value, sub, bg, color }) {
  return (
    <div className="flex items-start gap-4">
      <div className={`w-12 h-12 ${bg} ${color} rounded-full flex items-center justify-center shrink-0`}>
        <Icon size={24} />
      </div>
      <div>
        <h4 className="font-bold text-gray-900 mb-1">{label}</h4>
        <p className="text-gray-600">{value}</p>
        {sub && <p className="text-gray-500 text-sm mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}

export default function Contact() {
  const form = useFormValidation(contactFields);
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = async () => {
    await form.handleSubmit(async () => {
      await new Promise((r) => setTimeout(r, 1500));
      setSubmitted(true);
      form.reset();
    });
  };

  const inputClass = (name) => ({
    name: form.values[name],
    error: form.errors[name],
    touched: form.touched[name],
    onChange: (e) => form.handleChange(name, e.target.value),
    onBlur: () => form.handleBlur(name),
  });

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
            Let&rsquo;s Make Your Space Shine
          </motion.h1>
          <motion.p
            className="text-gray-600 text-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Ready for a premium cleaning experience? Reach out to us for bookings, custom quotes, or any inquiries. We&rsquo;re here to help you in Mumbai.
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto">

          <motion.div
            className="flex-1 flex flex-col gap-8"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100">
              <h3 className="text-2xl font-bold text-brand-blue-dark mb-8">Get In Touch</h3>
              <div className="space-y-6">
                {contactDetails.map((item, i) => (
                  <ContactCard key={i} {...item} />
                ))}
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-lg border border-gray-100">
              <h4 className="font-bold text-brand-blue-dark mb-4">Quick Connect</h4>
              <div className="flex gap-3">
                {quickLinks.map((item, i) => (
                  <a
                    key={i}
                    href={item.href}
                    className={`flex-1 ${item.bg} ${item.color} rounded-2xl p-4 text-center transition-colors`}
                  >
                    <item.icon size={24} className="mx-auto mb-1" />
                    <span className="text-xs font-bold block">{item.label}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="h-64 rounded-3xl overflow-hidden shadow-lg border border-gray-100">
              <iframe
                src={COMPANY.googleMapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`${COMPANY.name} Location`}
              />
            </div>
          </motion.div>

          <motion.div
            className="flex-1"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle size={40} className="text-green-600" />
                    </div>
                    <h3 className="text-3xl font-bold text-brand-blue-dark mb-3">Thank You!</h3>
                    <p className="text-gray-600 mb-8 max-w-sm mx-auto">
                      Your request has been received. We&rsquo;ll review your details and get back to you within 24 hours.
                    </p>
                    <Button variant="secondary" onClick={() => setSubmitted(false)} rightIcon={<ArrowRight size={18} />}>
                      Send Another Request
                    </Button>
                  </motion.div>
                ) : (
                  <motion.div key="form">
                    <h3 className="text-3xl font-bold text-brand-blue-dark mb-2">Request a Free Quote</h3>
                    <p className="text-gray-500 mb-8">Fill out the form below and we&rsquo;ll get back to you within 24 hours.</p>

                    <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); handleSubmit(); }} noValidate>
                      <Input label="Full Name" name="name" type="text" placeholder="John Doe" {...inputClass('name')} />

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Input label="Phone Number" name="phone" type="tel" placeholder="+91 96645 63202" {...inputClass('phone')} />
                        <Input label="Mumbai Suburb" name="suburb" type="text" placeholder="e.g., Sewri" {...inputClass('suburb')} />
                      </div>

                      <Input label="Email (Optional)" name="email" type="email" placeholder="john@example.com" {...inputClass('email')} />

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Select
                          label="Service Required"
                          name="service"
                          placeholder="Select a service"
                          options={serviceOptions}
                          {...inputClass('service')}
                        />
                        <Input label="Approx. Sq Ft" name="sqft" type="text" placeholder="e.g., 1200" {...inputClass('sqft')} />
                      </div>

                      <Input label="Preferred Date" name="preferredDate" type="date" {...inputClass('preferredDate')} />

                      <Textarea
                        label="Additional Details"
                        name="details"
                        rows={4}
                        placeholder="Tell us more about what needs cleaning..."
                        {...inputClass('details')}
                      />

                      <Button
                        type="submit"
                        variant="cta"
                        size="lg"
                        className="w-full mt-4"
                        loading={form.submitting}
                        rightIcon={!form.submitting ? <Send size={18} /> : undefined}
                      >
                        Send Request
                      </Button>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

        </div>

        <ScrollReveal>
          <div className="mt-20 bg-white p-8 md:p-12 rounded-3xl shadow-lg border border-gray-100 max-w-4xl mx-auto text-center">
            <MapPin size={36} className="text-brand-mint mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-brand-blue-dark mb-4">We Cover the Following Areas</h3>
            <p className="text-gray-600 mb-6">Our team travels across Mumbai to deliver premium cleaning. Currently serving:</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-2xl mx-auto">
              {SERVICE_AREAS.map((area, i) => (
                <motion.div
                  key={i}
                  className="flex items-center gap-2 bg-gray-50 px-4 py-3 rounded-xl border border-gray-100"
                  whileHover={{ scale: 1.03, borderColor: '#4fd1c5' }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <CheckCircle size={16} className="text-green-500 shrink-0" />
                  <span className="text-sm font-medium text-gray-700">{area}</span>
                </motion.div>
              ))}
            </div>
            <p className="text-sm text-gray-500 mt-6">Don&rsquo;t see your area? Contact us anyway &mdash; we&rsquo;re expanding rapidly!</p>
          </div>
        </ScrollReveal>

        <div className="mt-16 max-w-3xl mx-auto">
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-brand-blue-dark mb-8 text-center">Quick Answers</h2>
          </ScrollReveal>
          <div className="space-y-3">
            {FAQ_CONTACT.map((faq, idx) => (
              <FaqItem key={idx} {...faq} idx={idx} />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
