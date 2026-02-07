import ScrollFadeIn from '../../components/ScrollFadeIn';
import SectionHeading from '../../components/SectionHeading';
import { services } from '../../data/services';

export default function WhatWeDoSection() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollFadeIn>
          <SectionHeading
            title="How We Make Insurance Simple"
            subtitle="From start to finish, we handle the hard parts so you don't have to."
          />
        </ScrollFadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <ScrollFadeIn key={service.title} delay={i * 0.08}>
              <div className="rounded-xl border border-warm-gray-100 p-6 h-full hover:shadow-lg hover:border-teal-200 transition-all duration-300 group">
                <div className="w-12 h-12 rounded-lg bg-navy-700/5 flex items-center justify-center mb-4 group-hover:bg-gold-400/10 transition-colors duration-300">
                  <service.icon
                    size={24}
                    className="text-navy-700 group-hover:text-gold-500 transition-colors duration-300"
                  />
                </div>
                <h3 className="font-heading font-bold text-navy-700 mb-2">
                  {service.title}
                </h3>
                <p className="text-warm-gray-500 text-sm leading-relaxed">
                  {service.short}
                </p>
              </div>
            </ScrollFadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
