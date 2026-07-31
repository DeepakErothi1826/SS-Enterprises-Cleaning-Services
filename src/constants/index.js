import {
  CheckCircle, Award, Users, Star, Shield, Clock, Sparkles,
  Sofa, Building2, Briefcase, Truck, BedDouble
} from 'lucide-react';

export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact Us', path: '/contact' },
];

export const COMPANY = {
  name: 'Dynamic Warriors Cleaning Services',
  tagline: 'Professional House Cleaning Service',
  phone: '+91 96645 63202',
  googleRating: '5.0',
  googleReviews: 31,
  address: {
    line1: 'Rawji Sojpal Building, F/9, Golandaji Hill Road',
    line2: 'Shivaji Nagar, Sewri',
    line3: 'Mumbai, Maharashtra 400015',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400015',
    full: 'Rawji Sojpal Building, F/9, Golandaji Hill Road, Shivaji Nagar, Sewri, Mumbai, Maharashtra 400015',
  },
  hours: 'Open • Closes 8:00 PM',
  googleMapsEmbed: 'https://maps.google.com/maps?q=Rawji%20Sojpal%20Building%2C%20Shivaji%20Nagar%2C%20Sewri%2C%20Mumbai%2C%20Maharashtra%20400015&t=&z=15&ie=UTF8&iwloc=&output=embed',
};

export const STATS = [
  { icon: Users, value: '500+', label: 'Happy Families' },
  { icon: Star, value: '5.0', label: 'Google Rating' },
  { icon: Award, value: '31', label: 'Google Reviews' },
  { icon: CheckCircle, value: '100%', label: 'Satisfaction Pledge' },
];

export const SERVICES = [
  {
    title: 'Deep Cleaning',
    price: '2500',
    img: './images/cleaner.jpg',
    desc: 'Top-to-bottom intensive cleaning for homes that need a complete reset.',
    includes: ['All rooms, bathrooms & kitchen', 'Inside cabinets & appliances', 'Fan & light fixture dusting', 'Floor scrubbing & sanitization'],
  },
  {
    title: 'Standard Home Cleaning',
    price: '1500',
    img: './images/living-room.jpg',
    desc: 'Regular home cleaning that keeps every corner fresh, tidy, and hygienic.',
    includes: ['Dusting of all surfaces', 'Sweeping & mopping of floors', 'Kitchen & bathroom cleaning', 'Waste disposal & bin cleaning'],
  },
  {
    title: 'Office & Workplace Cleaning',
    price: '5000',
    img: './images/office.jpg',
    desc: 'Keep your workspace hygienic and presentable for employees and clients.',
    includes: ['Workstation & desk sanitization', 'Floor vacuuming & mopping', 'Waste disposal & bin cleaning', 'High-touch point disinfection'],
  },
  {
    title: 'Move-In Cleaning',
    price: '3000',
    img: './images/moving.jpg',
    desc: 'Move into a spotless home with a complete deep clean of your new property.',
    includes: ['Full property deep clean', 'Inside cupboard & shelf cleaning', 'Floor & wall spot cleaning', 'Balcony & window cleaning'],
  },
  {
    title: 'Move-Out Cleaning',
    price: '3000',
    img: './images/construction.jpg',
    desc: 'Leave your old property in pristine condition and make your move stress-free.',
    includes: ['Full property deep clean', 'Oven & hob cleaning', 'Floor & wall spot cleaning', 'Balcony & window cleaning'],
  },
  {
    title: 'Sofa Cleaning',
    price: '300',
    img: './images/upholstery.jpg',
    desc: 'Deep extraction cleaning to remove dust, allergens, and stubborn stains from your sofa.',
    includes: ['Pre-treatment of spots & stains', 'Hot water extraction method', 'Fabric protection application', 'Deodorizing and sanitizing'],
  },
  {
    title: 'Carpet Cleaning',
    price: '400',
    img: './images/interior.jpg',
    desc: 'Professional carpet cleaning that removes embedded dirt, allergens, and odors.',
    includes: ['Pre-treatment of spots & stains', 'Hot water extraction method', 'Stain & odor removal', 'Drying & vacuum finishing'],
  },
  {
    title: 'Mattress Cleaning',
    price: '600',
    img: './images/clean-home.jpg',
    desc: 'Sanitize your mattress and sleep fresh with allergen-free, hygienic bedding.',
    includes: ['Deep vacuum extraction', 'Stain & spot treatment', 'Dust mite & allergen removal', 'Deodorizing & sanitizing'],
  },
  {
    title: 'Chair Cleaning',
    price: '250',
    img: './images/gallery-10.jpg',
    desc: 'Revive office and home chairs with professional deep cleaning.',
    includes: ['Pre-treatment of spots & stains', 'Hot water extraction method', 'Fabric protection application', 'Deodorizing and sanitizing'],
  },
];

export const WHY_CHOOSE_US = [
  {
    icon: Clock,
    title: 'Trained & Certified Staff',
    desc: 'Every team member undergoes rigorous training in modern cleaning techniques, safety protocols, and customer etiquette before stepping into your home.',
    color: 'blue',
  },
  {
    icon: Sparkles,
    title: 'Eco-Friendly Products',
    desc: 'We use eco-friendly, non-toxic cleaning solutions that are safe for your family, pets, and the environment without compromising on cleaning power.',
    color: 'mint',
  },
  {
    icon: Shield,
    title: '100% Satisfaction Guarantee',
    desc: "If you're not delighted with any area, we'll re-clean it for free. Our supervisor personally inspects every job before we consider it complete.",
    color: 'gold',
  },
];

export const HOW_IT_WORKS = [
  { step: '01', title: 'Book Online', desc: 'Choose your service, pick a time slot, and book in seconds.' },
  { step: '02', title: 'We Arrive', desc: 'Our trained team arrives on time with all equipment & eco-friendly products.' },
  { step: '03', title: 'Deep Clean', desc: 'We meticulously clean every corner using proven techniques.' },
  { step: '04', title: 'You Inspect', desc: "Walk through with our supervisor. We clean until you're 100% satisfied." },
];

export const HOME_TESTIMONIALS = [
  { name: 'Verified Customer', text: 'I highly recommend them for sofa and carpet cleaning.', rating: 5 },
  { name: 'Happy Client', text: 'Truly impressed with the quality of work—highly recommended!', rating: 5 },
  { name: 'Satisfied Client', text: 'Very hard working, polite & gave a very good service.', rating: 5 },
];

export const GALLERY_IMAGES = [
  './images/upholstery.jpg', './images/bathroom.jpg', './images/cleaner.jpg',
  './images/windows.jpg', './images/construction.jpg', './images/promo.jpg',
  './images/living-room.jpg', './images/clean-home.jpg', './images/interior.jpg',
  './images/gallery-10.jpg', './images/gallery-11.jpg', './images/gallery-12.jpg',
  './images/gallery-13.jpg', './images/gallery-14.jpg', './images/gallery-15.jpg',
];

export const GALLERY_CATEGORIES = [
  { icon: Sofa, label: 'Sofa & Carpet', color: 'bg-blue-100 text-blue-600' },
  { icon: Building2, label: 'Full Home', color: 'bg-green-100 text-green-600' },
  { icon: Briefcase, label: 'Office & Workplace', color: 'bg-purple-100 text-purple-600' },
  { icon: Truck, label: 'Move-In / Move-Out', color: 'bg-orange-100 text-orange-600' },
  { icon: BedDouble, label: 'Mattress & Chair', color: 'bg-red-100 text-red-600' },
];

export const GALLERY_RESULTS = [
  { metric: '500+', label: 'Projects Completed', desc: 'Across Mumbai' },
  { metric: '98%', label: 'Client Satisfaction', desc: 'Based on post-service surveys' },
  { metric: '5.0', label: 'Average Rating', desc: 'Based on 31 Google Reviews' },
  { metric: '60M+', label: 'Sq Ft Cleaned', desc: 'And counting every month' },
];

export const GALLERY_TESTIMONIALS = [
  { name: 'Verified Customer', project: 'Sofa & Carpet Cleaning', text: 'I highly recommend them for sofa and carpet cleaning.', rating: 5 },
  { name: 'Happy Client', project: 'Home Deep Cleaning', text: 'Truly impressed with the quality of work—highly recommended!', rating: 5 },
  { name: 'Satisfied Client', project: 'Residential Cleaning', text: 'Very hard working, polite & gave a very good service.', rating: 5 },
];

export const ABOUT_VALUES = [
  {
    icon: 'Clock',
    title: 'Absolute Punctuality',
    desc: 'Time is valuable. Our professional Mumbaikar staff arrives strictly on schedule, ensuring your day goes exactly as planned.',
  },
  {
    icon: 'Sparkles',
    title: 'Professional Manners',
    desc: 'Our team is rigorously trained not only in deep cleaning techniques but in polite, respectful conduct within your private spaces.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Strict Quality Control',
    desc: "We don't cut corners, we clean them. Every job is supervised and cross-checked to meet our premium standards.",
  },
];

export const MILESTONES = [
  { year: '2021', event: 'Dynamic Warriors Cleaning Services was founded in Sewri, Mumbai, with a small team and a big vision for clean homes.' },
  { year: '2022', event: 'Expanded to offer sofa, carpet, and mattress deep cleaning services across Mumbai.' },
  { year: '2023', event: 'Grew into a trusted name for residential and commercial cleaning in Mumbai.' },
  { year: '2024', event: 'Introduced specialized move-in and move-out cleaning services for hassle-free relocations.' },
  { year: '2025', event: 'Achieved a 5.0 rating on Google with 31 customer reviews.' },
];

export const TEAM_MEMBERS = [
  { name: 'Rajesh Sharma', role: 'Founder & CEO', initials: 'RS' },
  { name: 'Priya Patel', role: 'Operations Manager', initials: 'PP' },
  { name: 'Vikram Singh', role: 'Head of Training', initials: 'VS' },
  { name: 'Anita Desai', role: 'Quality Supervisor', initials: 'AD' },
];

export const SERVICE_AREAS = [
  'Sewri', 'Parel', 'Wadala', 'Byculla',
  'Dadar', 'Lower Parel', 'Worli', 'Prabhadevi', 'Mazgaon', 'Reay Road',
];

export const SERVICE_AREAS_SIMPLE = [
  'Sewri', 'Parel', 'Wadala', 'Byculla', 'Dadar', 'Lower Parel', 'Worli', 'Prabhadevi',
];

export const FAQ_SERVICES = [
  { question: 'How long does a deep cleaning take?', answer: 'A typical 2BHK home takes 4-6 hours. Larger homes may take 6-8 hours. We\'ll give you an accurate estimate at the time of booking.' },
  { question: 'Do I need to be home during the cleaning?', answer: 'Not necessarily. Many clients provide us with access keys and trust us to clean while they\'re away. However, we recommend being present for the final walkthrough.' },
  { question: 'What products do you use?', answer: 'We use eco-friendly, non-toxic cleaning solutions that are safe for children and pets. If you have specific product preferences, let us know and we\'ll accommodate.' },
  { question: 'Do you provide cleaning equipment?', answer: 'Yes, we bring all necessary equipment vacuum cleaners, steam cleaners, microfiber cloths, mops, ladders, and all cleaning solutions. You don\'t need to provide anything.' },
  { question: 'What areas of Mumbai do you service?', answer: 'We primarily service Sewri, Parel, Wadala, Byculla, Dadar, Lower Parel, Worli, Prabhadevi, and nearby areas across Mumbai. Contact us for areas outside this range.' },
  { question: 'Can I get a refund if I\'m not satisfied?', answer: 'We offer a 100% satisfaction guarantee. If you\'re unhappy with any area, we\'ll re-clean it at no extra cost. If you\'re still not satisfied, we\'ll refund the portion for that area.' },
];

export const FAQ_CONTACT = [
  { question: 'How do I book a service?', answer: 'You can book by filling the form on this page or calling us directly at +91 96645 63202. We\'ll confirm your slot within 2 hours during business hours.' },
  { question: 'What is your cancellation policy?', answer: 'You can cancel or reschedule up to 12 hours before your appointment at no charge. Late cancellations may incur a small fee.' },
  { question: 'Do you offer recurring cleaning schedules?', answer: 'Yes! We offer weekly, bi-weekly, and monthly maintenance plans at discounted rates. Contact us for a custom quote.' },
  { question: 'How do I pay?', answer: 'We accept cash, UPI (Google Pay, PhonePe, Paytm), bank transfers, and credit/debit cards. Payment is due upon completion of the service.' },
];

export const GUARANTEES = [
  { icon: Shield, title: 'Insured & Bonded', desc: 'Full liability insurance coverage for your peace of mind.' },
  { icon: Clock, title: 'On-Time Guarantee', desc: 'We arrive at your scheduled time or the service is free.' },
  { icon: CheckCircle, title: '72-Hour Re-Clean', desc: 'Not satisfied? We\'ll re-clean any area within 72 hours for free.' },
];

export const SOCIAL_LINKS = {
  facebook: '#',
  instagram: '#',
  twitter: '#',
};
