import { Phone } from 'lucide-react';

export default function FloatingContact() {
  return (
    <a
      href="tel:+16125551234"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-teal-400 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-teal-500 hover:scale-110 transition-all duration-200 group"
      aria-label="Call us now"
    >
      <Phone size={24} className="group-hover:animate-pulse" />
      <span className="absolute right-full mr-3 whitespace-nowrap bg-navy-700 text-white text-sm px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
        Call Us Now
      </span>
    </a>
  );
}
