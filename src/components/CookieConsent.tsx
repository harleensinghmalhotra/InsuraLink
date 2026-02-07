import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('cookie-consent', 'declined');
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-0"
        >
          <div className="max-w-4xl mx-auto mb-4 md:mb-6 bg-white rounded-xl shadow-2xl border border-warm-gray-200 p-4 md:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <p className="text-sm text-warm-gray-600 flex-1">
              We use cookies to improve your experience on our site. By continuing to browse, you agree to our use of cookies.
            </p>
            <div className="flex items-center gap-3 flex-shrink-0">
              <button
                onClick={handleDecline}
                className="px-4 py-2 text-sm font-medium text-warm-gray-500 hover:text-navy-700 transition-colors"
              >
                Decline
              </button>
              <button
                onClick={handleAccept}
                className="px-5 py-2 text-sm font-semibold bg-teal-400 text-white rounded-lg hover:bg-teal-500 transition-colors"
              >
                Accept
              </button>
              <button
                onClick={handleDecline}
                className="p-1 text-warm-gray-400 hover:text-warm-gray-600 transition-colors"
                aria-label="Close cookie banner"
              >
                <X size={18} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
