import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-brand-blue-dark text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-brand-gold rounded-full flex items-center justify-center text-brand-blue-dark font-bold text-xl">
                DW
              </div>
              <span className="text-2xl font-bold text-white">Dynamic Warriors Cleaning Services</span>
            </div>
            <p className="text-gray-400 mb-6">
              Professional residential and commercial cleaning services for your home and office in Mumbai. We handle the mess, you enjoy the clean.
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
              <li className="text-gray-400">Deep Cleaning</li>
              <li className="text-gray-400">Standard Home Cleaning</li>
              <li className="text-gray-400">Office & Workplace Cleaning</li>
              <li className="text-gray-400">Move-In / Move-Out Cleaning</li>
              <li className="text-gray-400">Sofa & Carpet Cleaning</li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-xl font-bold mb-6 text-brand-mint">Contact Info</h4>
            <ul className="space-y-3 text-gray-400">
              <li>Rawji Sojpal Building, F/9</li>
              <li>Golandaji Hill Road, Shivaji Nagar</li>
              <li>Sewri, Mumbai</li>
              <li>Maharashtra 400015</li>
              <li className="pt-4 text-brand-gold font-bold">+91 96645 63202</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Dynamic Warriors Cleaning Services. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-brand-mint">Privacy Policy</a>
            <a href="#" className="hover:text-brand-mint">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
