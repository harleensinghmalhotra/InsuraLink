import { useEffect, useState } from 'react';
import PageHero from '../components/PageHero';
import ScrollFadeIn from '../components/ScrollFadeIn';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import AccordionItem from '../components/AccordionItem';
import { services, faqItems } from '../data/services';

export default function Services() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    document.title = 'Our Services — Insuralink Services';
  }, []);

  return (
    <>
      <PageHero
        title="Complete Insurance Assistance, Start to Finish"
        subtitle="We take the confusion out of insurance so you can focus on what matters most."
      />

      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16 md:space-y-24">
            {services.map((service, i) => (
              <ScrollFadeIn key={service.title}>
                <div
                  className={`flex flex-col gap-8 items-center ${
                    i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className="md:w-2/5 flex justify-center">
                    <div className="w-32 h-32 md:w-40 md:h-40 rounded-2xl bg-gradient-to-br from-cream-100 to-cream-200 flex items-center justify-center border border-warm-gray-100 shadow-sm">
                      <service.icon
                        size={56}
                        className="text-teal-400"
                        strokeWidth={1.5}
                      />
                    </div>
                  </div>
                  <div className="md:w-3/5">
                    <h3 className="font-heading font-bold text-2xl text-navy-700 mb-4">
                      {service.title}
                    </h3>
                    <p className="text-warm-gray-500 leading-relaxed mb-6">
                      {service.description}
                    </p>
                    <Button to="/contact" size="sm">
                      Get Help With This
                    </Button>
                  </div>
                </div>
              </ScrollFadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-cream-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollFadeIn>
            <SectionHeading
              title="Frequently Asked Questions"
              subtitle="Have a question? We've got answers."
            />
          </ScrollFadeIn>
          <ScrollFadeIn>
            <div className="space-y-3">
              {faqItems.map((item, i) => (
                <AccordionItem
                  key={i}
                  question={item.question}
                  answer={item.answer}
                  isOpen={openFaq === i}
                  onToggle={() => setOpenFaq(openFaq === i ? null : i)}
                />
              ))}
            </div>
          </ScrollFadeIn>
        </div>
      </section>
    </>
  );
}
