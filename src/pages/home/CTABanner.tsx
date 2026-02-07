import ScrollFadeIn from '../../components/ScrollFadeIn';
import Button from '../../components/Button';

export default function CTABanner() {
  return (
    <section className="py-20 md:py-24 bg-gradient-to-r from-gold-400 to-gold-500 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_right,_rgba(27,42,74,0.08),_transparent_60%)]" />
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <ScrollFadeIn>
          <h2 className="text-3xl md:text-4xl font-bold text-navy-700 mb-4">
            Don't Navigate Insurance Alone
          </h2>
          <p className="text-navy-700/70 text-lg mb-8 max-w-2xl mx-auto">
            We're here to help you every step of the way. Schedule a free consultation and let us
            take the stress out of insurance.
          </p>
          <Button to="/contact" variant="outline" size="lg">
            Schedule Your Free Consultation Today
          </Button>
        </ScrollFadeIn>
      </div>
    </section>
  );
}
