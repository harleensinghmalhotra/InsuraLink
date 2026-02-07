import { useEffect } from 'react';
import { Heart, Unlock, UsersRound, ShieldCheck } from 'lucide-react';
import PageHero from '../components/PageHero';
import ScrollFadeIn from '../components/ScrollFadeIn';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import { teamMembers, timeline } from '../data/team';

const values = [
  {
    icon: Heart,
    title: 'Compassion',
    description: 'Every client is treated with dignity and care.',
  },
  {
    icon: Unlock,
    title: 'Accessibility',
    description: 'We remove barriers, not create them.',
  },
  {
    icon: UsersRound,
    title: 'Community',
    description: 'We are part of the neighborhoods we serve.',
  },
  {
    icon: ShieldCheck,
    title: 'Integrity',
    description: 'Transparent, honest, and always in your corner.',
  },
];

export default function About() {
  useEffect(() => {
    document.title = 'About Us — Insuralink Services';
  }, []);

  return (
    <>
      <PageHero
        title="Our Story, Our Mission, Our Community"
        subtitle="Learn about the people and purpose behind Insuralink Services."
      />

      <section className="py-20 md:py-28 bg-cream-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollFadeIn>
            <div className="w-16 h-1 rounded-full bg-gold-400 mx-auto mb-8" />
            <h2 className="text-2xl md:text-3xl font-bold text-navy-700 mb-6">Our Mission</h2>
            <p className="text-lg text-warm-gray-500 leading-relaxed">
              Insuralink Services exists to bridge the gap between underserved communities and
              the insurance coverage they need. We believe no one should face the complexity of
              insurance alone — especially those already facing life's toughest challenges.
            </p>
          </ScrollFadeIn>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollFadeIn>
            <SectionHeading
              title="Our Values"
              subtitle="The principles that guide everything we do."
            />
          </ScrollFadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <ScrollFadeIn key={value.title} delay={i * 0.1}>
                <div className="text-center p-8 rounded-xl border border-warm-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full group">
                  <div className="w-14 h-14 rounded-xl bg-gold-50 flex items-center justify-center mx-auto mb-5 group-hover:bg-gold-400 transition-colors duration-300">
                    <value.icon
                      size={28}
                      className="text-gold-400 group-hover:text-white transition-colors duration-300"
                    />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-navy-700 mb-2">
                    {value.title}
                  </h3>
                  <p className="text-warm-gray-500 text-sm">{value.description}</p>
                </div>
              </ScrollFadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-cream-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollFadeIn>
            <SectionHeading title="Our Journey" subtitle="From a small idea to a community movement." />
          </ScrollFadeIn>
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-teal-200 md:-translate-x-0.5" />
            {timeline.map((item, i) => (
              <ScrollFadeIn key={item.year} delay={i * 0.1}>
                <div
                  className={`relative flex items-start gap-6 mb-12 last:mb-0 ${
                    i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className="hidden md:block md:w-1/2" />
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-teal-400 border-4 border-cream-100 -translate-x-1/2 mt-1.5 z-10" />
                  <div className="pl-12 md:pl-0 md:w-1/2">
                    <div
                      className={`bg-white rounded-xl p-6 border border-warm-gray-100 shadow-sm ${
                        i % 2 === 0 ? 'md:ml-8' : 'md:mr-8'
                      }`}
                    >
                      <span className="inline-block px-3 py-1 bg-teal-50 text-teal-500 text-sm font-bold rounded-full mb-3">
                        {item.year}
                      </span>
                      <h3 className="font-heading font-bold text-navy-700 mb-2">{item.title}</h3>
                      <p className="text-warm-gray-500 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollFadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollFadeIn>
            <SectionHeading
              title="Meet Our Team"
              subtitle="Dedicated professionals who care about your community."
            />
          </ScrollFadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, i) => (
              <ScrollFadeIn key={member.name} delay={i * 0.1}>
                <div className="text-center group">
                  <div className="w-28 h-28 rounded-full bg-gradient-to-br from-teal-400 to-navy-600 mx-auto mb-5 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
                    <span className="text-white text-2xl font-bold">{member.initials}</span>
                  </div>
                  <h3 className="font-heading font-bold text-lg text-navy-700">{member.name}</h3>
                  <p className="text-teal-400 font-medium text-sm mb-3">{member.title}</p>
                  <p className="text-warm-gray-500 text-sm leading-relaxed">{member.bio}</p>
                </div>
              </ScrollFadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24 bg-gradient-to-r from-teal-400 to-teal-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollFadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Experience the Insuralink Difference?
            </h2>
            <p className="text-white/80 text-lg mb-8">
              Contact us today and let us show you what community-focused insurance help looks like.
            </p>
            <Button to="/contact" size="lg">
              Contact Us Today
            </Button>
          </ScrollFadeIn>
        </div>
      </section>
    </>
  );
}
