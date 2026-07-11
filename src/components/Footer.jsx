import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-brand-blue-dark text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-brand-gold rounded-full flex items-center justify-center text-brand-blue-dark font-bold text-xl">
                SS
              </div>
              <span className="text-2xl font-bold text-white">Enterprises</span>
            </div>
            <p className="text-gray-400 mb-6">
              Premium deep cleaning services for your home and office in Mumbai. We handle the mess, you enjoy the clean.
            </p>
          </div>
          
          <div>
            <h4 className="text-xl font-bold mb-6 text-brand-mint">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-white transition-colors">Services</Link></li>
              <li><Link to="/gallery" className="text-gray-400 hover:text-white transition-colors">Gallery</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-xl font-bold mb-6 text-brand-mint">Our Services</h4>
            <ul className="space-y-3">
              <li className="text-gray-400">Carpet & Upholstery Cleaning</li>
              <li className="text-gray-400">Regular Domestic Cleaning</li>
              <li className="text-gray-400">Window Washing Wizards</li>
              <li className="text-gray-400">After Building Cleaning</li>
              <li className="text-gray-400">Post-Construction Cleaning</li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-xl font-bold mb-6 text-brand-mint">Contact Info</h4>
            <ul className="space-y-3 text-gray-400">
              <li>Shop no.8, Bal Vikas Mandal</li>
              <li>Sainath Nagar Rd, near Hanuman Mandir</li>
              <li>Indira Nagar, Ghatkopar West</li>
              <li>Mumbai, Maharashtra 400086</li>
              <li className="pt-4 text-brand-gold font-bold">+91 98765 43210</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} SS Enterprises. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-brand-mint">Privacy Policy</a>
            <a href="#" className="hover:text-brand-mint">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
