import { motion } from 'framer-motion';
import { CheckCircle, Globe, Award, Users } from 'lucide-react';
import Button from '../../components/Button';

const trustBadges = [
  { icon: Users, label: '5,000+ Clients Served' },
  { icon: Award, label: '6 Years of Service' },
  { icon: CheckCircle, label: 'MNsure Certified' },
  { icon: Globe, label: 'Multilingual Support' },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-navy-700 via-navy-600 to-teal-600 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(42,157,143,0.3),_transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(212,167,69,0.1),_transparent_50%)]" />
        <div className="absolute top-20 right-10 w-96 h-96 bg-teal-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-gold-400/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 bg-gold-400/20 text-gold-300 text-sm font-medium rounded-full mb-6 border border-gold-400/30">
              Bridging the Gap to Coverage That Cares
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] mb-6"
          >
            Insurance Help Made Simple{' '}
            <span className="text-gold-400">for Everyone</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-cream-200 mb-10 max-w-2xl leading-relaxed"
          >
            We help Minneapolis families and individuals navigate MNsure insurance
            services — no matter your background, language, or situation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button to="/contact" size="lg">
              Get Free Consultation
            </Button>
            <Button to="/services" variant="outline-white" size="lg">
              Learn How We Help
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {trustBadges.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2.5 px-4 py-3 bg-white/10 backdrop-blur-sm rounded-xl border border-white/10"
            >
              <Icon size={20} className="text-gold-400 flex-shrink-0" />
              <span className="text-white text-sm font-medium">{label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
