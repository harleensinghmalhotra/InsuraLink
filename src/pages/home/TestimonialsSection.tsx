import { Quote } from 'lucide-react';
import ScrollFadeIn from '../../components/ScrollFadeIn';
import SectionHeading from '../../components/SectionHeading';
import { testimonials } from '../../data/testimonials';

export default function TestimonialsSection() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollFadeIn>
          <SectionHeading
            title="What Our Clients Say"
            subtitle="Real stories from real people in our community."
          />
        </ScrollFadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <ScrollFadeIn key={t.name} delay={i * 0.1}>
              <div className="bg-cream-50 rounded-xl p-6 h-full border-l-4 border-gold-400 hover:shadow-md transition-shadow duration-300">
                <Quote size={24} className="text-gold-400/40 mb-3" />
                <p className="text-navy-700 font-medium leading-relaxed mb-4 italic">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-navy-600 flex items-center justify-center text-white text-sm font-bold">
                    {t.name.charAt(0)}
                  </div>
                  <span className="text-sm font-semibold text-navy-700">{t.name}</span>
                </div>
              </div>
            </ScrollFadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
