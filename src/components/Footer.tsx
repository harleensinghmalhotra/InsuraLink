import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, Twitter, MapPin, Phone, Mail } from 'lucide-react';
import Logo from './Logo';

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
  { label: 'Resources', to: '/resources' },
];

const socialLinks = [
  { icon: Facebook, label: 'Facebook', href: '#' },
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: Twitter, label: 'Twitter', href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-navy-700 text-white" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-1">
            <Logo light size="md" />
            <p className="mt-4 text-cream-300 text-sm leading-relaxed">
              Bridging the Gap to Coverage That Cares
            </p>
            <div className="flex gap-3 mt-6">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold-400 hover:text-navy-700 transition-all duration-200"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-lg mb-4 text-white">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-cream-300 hover:text-gold-400 transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-lg mb-4 text-white">Contact Us</h3>
            <ul className="space-y-4 text-sm text-cream-300">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-teal-400 flex-shrink-0 mt-0.5" />
                <span>123 Community Way, Suite 200<br />Minneapolis, MN 55401</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-teal-400 flex-shrink-0" />
                <a href="tel:+16125551234" className="hover:text-gold-400 transition-colors">
                  (612) 555-1234
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-teal-400 flex-shrink-0" />
                <a href="mailto:help@insuralinkservices.com" className="hover:text-gold-400 transition-colors">
                  help@insuralinkservices.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-lg mb-4 text-white">Office Hours</h3>
            <ul className="space-y-2 text-sm text-cream-300">
              <li className="flex justify-between">
                <span>Monday - Friday</span>
                <span>9AM - 5PM</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday</span>
                <span>By Appointment</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday</span>
                <span>Closed</span>
              </li>
            </ul>
            <div className="mt-6 px-4 py-3 bg-teal-400/10 rounded-lg border border-teal-400/20">
              <p className="text-xs text-teal-300 font-medium">Proudly Serving Minneapolis Communities</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-cream-400 text-xs">
            &copy; {new Date().getFullYear()} Insuralink Services. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-cream-400">
            <a href="#" className="hover:text-gold-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
