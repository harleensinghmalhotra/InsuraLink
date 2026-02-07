import { Globe, Footprints, DollarSign } from 'lucide-react';
import ScrollFadeIn from '../../components/ScrollFadeIn';
import SectionHeading from '../../components/SectionHeading';

const reasons = [
  {
    icon: Globe,
    title: 'We Speak Your Language',
    description:
      'Our multilingual team provides culturally aware support in over 15 languages, so you always feel understood and respected.',
  },
  {
    icon: Footprints,
    title: 'We Walk With You',
    description:
      "We don't just fill out forms — we guide you through the entire process from start to finish, answering every question along the way.",
  },
  {
    icon: DollarSign,
    title: 'We Make It Affordable',
    description:
      'With sliding-scale pricing and community-based rates, we make sure cost is never a barrier to getting the help you need.',
  },
];

export default function WhyChooseUsSection() {
  return (
    <section className="py-20 md:py-28 bg-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollFadeIn>
          <SectionHeading title="Why Choose Us" />
        </ScrollFadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reasons.map((reason, i) => (
            <ScrollFadeIn key={reason.title} delay={i * 0.12}>
              <div className="text-center p-8 rounded-2xl bg-white border border-warm-gray-100 hover:shadow-lg transition-all duration-300">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-400 to-teal-500 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-teal-400/20">
                  <reason.icon size={30} className="text-white" />
                </div>
                <h3 className="font-heading font-bold text-xl text-navy-700 mb-3">
                  {reason.title}
                </h3>
                <p className="text-warm-gray-500 leading-relaxed">{reason.description}</p>
              </div>
            </ScrollFadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
