import { useState, useCallback, memo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, MapPin, Menu, X, MessageCircle } from 'lucide-react';
import { NAV_LINKS, COMPANY, SOCIAL_LINKS } from '../../constants';
import useLockBodyScroll from '../../hooks/useLockBodyScroll';

const SocialIcon = ({ href, label, children }) => (
  <a
    href={href}
    className="hover:text-brand-mint transition-colors"
    aria-label={label}
    rel="noopener noreferrer"
    target="_blank"
  >
    {children}
  </a>
);

const NavLink = memo(function NavLink({ link, isActive, onClick }) {
  return (
    <Link
      to={link.path}
      onClick={onClick}
      className={`relative font-semibold transition-colors duration-200 py-2
        after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-brand-mint after:transition-all after:duration-300
        ${isActive
          ? 'text-brand-blue after:w-full'
          : 'text-gray-600 hover:text-brand-blue after:w-0 hover:after:w-full'
        }`}
      aria-current={isActive ? 'page' : undefined}
    >
      {link.name}
    </Link>
  );
});

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useLockBodyScroll(menuOpen);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const toggleMenu = useCallback(() => setMenuOpen((prev) => !prev), []);

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm">
      <div className="bg-brand-blue text-white text-sm hidden lg:block">
        <div className="container mx-auto px-4 flex justify-between items-center h-10">
          <div className="flex gap-6">
            <a href={`tel:${COMPANY.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 hover:text-brand-mint transition-colors">
              <Phone size={14} aria-hidden="true" />
              <span>{COMPANY.phone}</span>
            </a>
            <span className="flex items-center gap-2">
              <MapPin size={14} aria-hidden="true" />
              <span>Sewri, Mumbai</span>
            </span>
          </div>
          <div className="flex gap-3">
            <SocialIcon href={SOCIAL_LINKS.facebook} label="Facebook">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </SocialIcon>
            <SocialIcon href={SOCIAL_LINKS.instagram} label="Instagram">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </SocialIcon>
            <SocialIcon href={SOCIAL_LINKS.twitter} label="Twitter">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
            </SocialIcon>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16 md:h-20">
          <Link to="/" className="flex items-center gap-2.5 shrink-0" onClick={closeMenu} aria-label={`${COMPANY.name} Home`}>
            <div className="w-10 h-10 bg-brand-blue rounded-full flex items-center justify-center text-white font-bold text-lg">
              DW
            </div>
            <div>
              <span className="text-xl font-bold text-brand-blue-dark leading-tight block -mb-1">Dynamic Warriors</span>
              <span className="text-[10px] text-brand-mint font-semibold uppercase tracking-widest leading-tight block">Cleaning Services</span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <NavLink key={link.name} link={link} isActive={isActive(link.path)} />
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${COMPANY.phone.replace(/\s/g, '')}`}
              className="hidden sm:flex items-center gap-2 bg-brand-mint/10 text-brand-mint font-bold py-2 px-4 rounded-full text-sm hover:bg-brand-mint/20 transition-colors lg:hidden xl:flex"
              aria-label="Call us"
            >
              <Phone size={16} />
              <span className="hidden xl:inline">{COMPANY.phone}</span>
            </a>

            <Link
              to="/contact"
              className="bg-brand-gold text-brand-blue-dark font-bold py-2.5 px-6 rounded-full shadow-md hover:bg-yellow-400 hover:shadow-lg transition-all duration-200 active:scale-[0.97] text-sm"
            >
              Get a Quote
            </Link>

            <button
              onClick={toggleMenu}
              className="lg:hidden p-2 text-brand-blue-dark hover:text-brand-mint transition-colors"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={closeMenu} />
          <div className="absolute top-0 right-0 w-72 sm:w-80 h-full bg-white shadow-2xl pt-24 pb-8 px-6 overflow-y-auto">
            <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={closeMenu}
                  className={`py-3 px-4 rounded-xl text-lg font-bold transition-all duration-200 ${
                    isActive(link.path)
                      ? 'bg-brand-blue text-white shadow-md'
                      : 'text-brand-blue-dark hover:bg-gray-100'
                  }`}
                  aria-current={isActive(link.path) ? 'page' : undefined}
                >
                  {link.name}
                </Link>
              ))}

              <div className="border-t border-gray-100 my-6 pt-6 space-y-4">
                <a href={`tel:${COMPANY.phone.replace(/\s/g, '')}`} className="flex items-center gap-3 text-gray-600 hover:text-brand-mint transition-colors">
                  <Phone size={18} className="text-brand-mint" />
                  <span className="font-medium">{COMPANY.phone}</span>
                </a>
                <span className="flex items-center gap-3 text-gray-600">
                  <MapPin size={18} className="text-brand-mint" />
                  <span className="font-medium">Sewri, Mumbai</span>
                </span>
              </div>

              <div className="flex gap-3 mt-2">
                <a href={SOCIAL_LINKS.facebook} className="flex-1 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-2xl py-3 text-center transition-colors" aria-label="Facebook">
                  <svg className="mx-auto" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                </a>
                <a href={SOCIAL_LINKS.instagram} className="flex-1 bg-pink-50 hover:bg-pink-100 text-pink-600 rounded-2xl py-3 text-center transition-colors" aria-label="Instagram">
                  <svg className="mx-auto" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                </a>
                <a href={SOCIAL_LINKS.twitter} className="flex-1 bg-sky-50 hover:bg-sky-100 text-sky-600 rounded-2xl py-3 text-center transition-colors" aria-label="Twitter">
                  <svg className="mx-auto" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
                </a>
                <a href={`https://wa.me/${COMPANY.phone.replace(/[\s+]/g, '')}`} className="flex-1 bg-green-50 hover:bg-green-100 text-green-600 rounded-2xl py-3 text-center transition-colors" aria-label="WhatsApp">
                  <MessageCircle className="mx-auto" size={20} />
                </a>
              </div>

              <Link
                to="/contact"
                onClick={closeMenu}
                className="mt-6 bg-brand-gold text-brand-blue-dark font-bold py-3.5 px-6 rounded-xl text-center shadow-md hover:bg-yellow-400 transition-all block"
              >
                Get a Quote
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}

export default memo(Navbar);
