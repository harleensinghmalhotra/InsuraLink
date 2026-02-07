import { useEffect, useState, useRef, FormEvent } from 'react';
import { MapPin, Phone, Mail, Clock, AlertTriangle, CheckCircle, Loader2 } from 'lucide-react';
import PageHero from '../components/PageHero';
import ScrollFadeIn from '../components/ScrollFadeIn';
import Button from '../components/Button';

const languages = ['English', 'Spanish', 'Somali', 'Hmong', 'Amharic', 'Oromo', 'Other'];
const helpTypes = [
  'New Application',
  'Renewal',
  'Reporting Changes',
  'Responding to Notice',
  'Other',
];

export default function Contact() {
  const [formData, setFormData] = useState({
    full_name: '',
    phone: '',
    email: '',
    preferred_language: 'English',
    help_type: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; phone?: string }>({});
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = 'Contact Us — Insuralink Services';
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === 'email' || name === 'phone') {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validateFields = (): boolean => {
    const errors: { email?: string; phone?: string } = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address';
    }
    const digits = formData.phone.replace(/\D/g, '');
    if (!digits || digits.length !== 10) {
      errors.phone = 'Please enter a valid 10-digit phone number';
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const scrollToStatus = () => {
    setTimeout(() => {
      statusRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateFields()) return;
    setStatus('loading');

    try {
      await new Promise((resolve) => setTimeout(resolve, 600));
      setStatus('success');
      setFormData({
        full_name: '',
        phone: '',
        email: '',
        preferred_language: 'English',
        help_type: '',
        message: '',
      });
      scrollToStatus();
    } catch {
      setStatus('error');
      scrollToStatus();
    }
  };

  const inputClasses =
    'w-full px-4 py-3 rounded-xl border border-warm-gray-200 bg-white text-navy-700 placeholder-warm-gray-400 focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20 outline-none transition-all duration-200 text-base';

  return (
    <>
      <PageHero
        title="Let's Talk. We're Ready to Help."
        subtitle="Reach out and let us know how we can support you."
      />

      <section className="py-20 md:py-28 bg-cream-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            <ScrollFadeIn className="lg:col-span-3">
              <div className="bg-white rounded-2xl p-6 md:p-10 border border-warm-gray-100 shadow-sm">
                <h2 className="font-heading font-bold text-2xl text-navy-700 mb-2">
                  Send Us a Message
                </h2>
                <p className="text-warm-gray-500 mb-8">
                  Fill out the form below and we'll get back to you within one business day.
                </p>

                {status === 'success' && (
                  <div ref={statusRef} className="mb-6 p-4 bg-teal-50 border border-teal-200 rounded-xl flex items-start gap-3">
                    <CheckCircle size={20} className="text-teal-500 flex-shrink-0 mt-0.5" />
                    <p className="text-teal-700 text-sm">
                      We have received your request and will reach out within one business day.
                    </p>
                  </div>
                )}

                {status === 'error' && (
                  <div ref={statusRef} className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
                    <AlertTriangle size={20} className="text-red-500 flex-shrink-0 mt-0.5" />
                    <p className="text-red-700 text-sm">
                      Something went wrong. Please try again or call us directly.
                    </p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="full_name" className="block text-sm font-medium text-navy-700 mb-1.5">
                      Full Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="full_name"
                      name="full_name"
                      type="text"
                      required
                      value={formData.full_name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className={inputClasses}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-navy-700 mb-1.5">
                        Phone Number <span className="text-red-400">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="(612) 555-0000"
                        className={`${inputClasses} ${fieldErrors.phone ? 'border-red-400 focus:border-red-400 focus:ring-red-400/20' : ''}`}
                      />
                      {fieldErrors.phone && (
                        <p className="mt-1.5 text-xs text-red-500">{fieldErrors.phone}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-navy-700 mb-1.5">
                        Email Address <span className="text-red-400">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className={`${inputClasses} ${fieldErrors.email ? 'border-red-400 focus:border-red-400 focus:ring-red-400/20' : ''}`}
                      />
                      {fieldErrors.email && (
                        <p className="mt-1.5 text-xs text-red-500">{fieldErrors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="preferred_language" className="block text-sm font-medium text-navy-700 mb-1.5">
                        Preferred Language
                      </label>
                      <select
                        id="preferred_language"
                        name="preferred_language"
                        value={formData.preferred_language}
                        onChange={handleChange}
                        className={inputClasses}
                      >
                        {languages.map((lang) => (
                          <option key={lang} value={lang}>
                            {lang}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="help_type" className="block text-sm font-medium text-navy-700 mb-1.5">
                        How Can We Help?
                      </label>
                      <select
                        id="help_type"
                        name="help_type"
                        value={formData.help_type}
                        onChange={handleChange}
                        className={inputClasses}
                      >
                        <option value="">Select an option</option>
                        {helpTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-navy-700 mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your situation and how we can help..."
                      className={inputClasses + ' resize-none'}
                    />
                  </div>

                  <Button type="submit" disabled={status === 'loading'} className="w-full sm:w-auto">
                    {status === 'loading' ? (
                      <>
                        <Loader2 size={18} className="animate-spin mr-2" />
                        Sending...
                      </>
                    ) : (
                      'Send My Request'
                    )}
                  </Button>
                </form>
              </div>
            </ScrollFadeIn>

            <ScrollFadeIn className="lg:col-span-2" delay={0.15}>
              <div className="space-y-6">
                <div className="bg-white rounded-2xl p-6 md:p-8 border border-warm-gray-100 shadow-sm">
                  <h3 className="font-heading font-bold text-lg text-navy-700 mb-6">
                    Contact Information
                  </h3>
                  <ul className="space-y-5">
                    <li className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-teal-50 flex items-center justify-center flex-shrink-0">
                        <MapPin size={20} className="text-teal-400" />
                      </div>
                      <div>
                        <p className="font-medium text-navy-700 text-sm">Office Address</p>
                        <p className="text-warm-gray-500 text-sm">
                          123 Community Way, Suite 200
                          <br />
                          Minneapolis, MN 55401
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-teal-50 flex items-center justify-center flex-shrink-0">
                        <Phone size={20} className="text-teal-400" />
                      </div>
                      <div>
                        <p className="font-medium text-navy-700 text-sm">Phone</p>
                        <a href="tel:+16125551234" className="text-teal-400 hover:text-teal-500 text-sm transition-colors">
                          (612) 555-1234
                        </a>
                      </div>
                    </li>
                    <li className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-teal-50 flex items-center justify-center flex-shrink-0">
                        <Mail size={20} className="text-teal-400" />
                      </div>
                      <div>
                        <p className="font-medium text-navy-700 text-sm">Email</p>
                        <a href="mailto:help@insuralinkservices.com" className="text-teal-400 hover:text-teal-500 text-sm transition-colors">
                          help@insuralinkservices.com
                        </a>
                      </div>
                    </li>
                    <li className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-teal-50 flex items-center justify-center flex-shrink-0">
                        <Clock size={20} className="text-teal-400" />
                      </div>
                      <div>
                        <p className="font-medium text-navy-700 text-sm">Office Hours</p>
                        <p className="text-warm-gray-500 text-sm">
                          Mon - Fri: 9:00 AM - 5:00 PM
                          <br />
                          Saturday: By Appointment
                        </p>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="bg-white rounded-2xl overflow-hidden border border-warm-gray-100 shadow-sm">
                  <div className="w-full h-48 bg-gradient-to-br from-cream-200 to-cream-300 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin size={32} className="text-teal-400 mx-auto mb-2" />
                      <p className="text-sm text-warm-gray-500 font-medium">Minneapolis, MN</p>
                    </div>
                  </div>
                  <div className="p-5">
                    <h4 className="font-heading font-semibold text-navy-700 text-sm mb-1">
                      Prefer to Visit?
                    </h4>
                    <p className="text-warm-gray-500 text-xs leading-relaxed">
                      We're located in the heart of Minneapolis with free parking available.
                      Accessible entrance on the ground floor.
                    </p>
                  </div>
                </div>

                <div className="bg-gold-50 rounded-2xl p-6 border border-gold-200">
                  <div className="flex items-start gap-3">
                    <AlertTriangle size={22} className="text-gold-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-heading font-bold text-navy-700 mb-1">
                        Urgent Deadline?
                      </h4>
                      <p className="text-warm-gray-600 text-sm leading-relaxed">
                        If you have an urgent insurance deadline, call us directly at{' '}
                        <a href="tel:+16125551234" className="text-teal-500 font-semibold hover:underline">
                          (612) 555-1234
                        </a>{' '}
                        and we'll prioritize your case.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollFadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
