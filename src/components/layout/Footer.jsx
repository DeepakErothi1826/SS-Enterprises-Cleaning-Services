import { memo } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, MessageCircle } from 'lucide-react';
import { COMPANY, NAV_LINKS, SERVICES, SERVICE_AREAS_SIMPLE, SOCIAL_LINKS } from '../../constants';

const FooterLink = ({ to, children }) => (
  <li>
    <Link to={to} className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">
      {children}
    </Link>
  </li>
);

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-blue-dark text-white" role="contentinfo">
      <div className="container mx-auto px-4 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-6" aria-label={`${COMPANY.name} Home`}>
              <div className="w-10 h-10 bg-brand-gold rounded-full flex items-center justify-center text-brand-blue-dark font-bold text-lg">
                DW
              </div>
              <div>
                <span className="text-xl font-bold text-white leading-tight block -mb-1">{COMPANY.name}</span>
                <span className="text-[10px] text-brand-gold font-semibold uppercase tracking-widest leading-tight block">Cleaning Services</span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Professional residential and commercial cleaning services across Mumbai. We handle the mess, you enjoy the clean.
            </p>
            <div className="flex gap-3">
              <a href={SOCIAL_LINKS.facebook} className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-brand-mint/20 transition-colors" aria-label="Facebook">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href={SOCIAL_LINKS.instagram} className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-brand-mint/20 transition-colors" aria-label="Instagram">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href={SOCIAL_LINKS.twitter} className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-brand-mint/20 transition-colors" aria-label="Twitter">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
              </a>
              <a href={`https://wa.me/${COMPANY.phone.replace(/[\s+]/g, '')}`} className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-brand-mint/20 transition-colors" aria-label="WhatsApp">
                <MessageCircle size={16} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold text-brand-mint mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <FooterLink key={link.name} to={link.path}>{link.name}</FooterLink>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-brand-mint mb-5">Our Services</h4>
            <ul className="space-y-3">
              {SERVICES.slice(0, 5).map((s, i) => (
                <li key={i} className="text-gray-400 text-sm">{s.title}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-brand-mint mb-5">Contact Info</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-brand-gold shrink-0 mt-0.5" />
                <span>{COMPANY.address.full}</span>
              </li>
              <li>
                <a href={`tel:${COMPANY.phone.replace(/\s/g, '')}`} className="flex items-center gap-3 hover:text-white transition-colors">
                  <Phone size={16} className="text-brand-gold shrink-0" />
                  <span>{COMPANY.phone}</span>
                </a>
              </li>
              <li className="pt-2">
                <p className="text-xs text-gray-500">Service Areas:</p>
                <p className="text-gray-400">{SERVICE_AREAS_SIMPLE.join(', ')}</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-gray-500 text-xs">
          <p>&copy; {year} {COMPANY.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default memo(Footer);
