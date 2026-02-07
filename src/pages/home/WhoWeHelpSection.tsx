import { Home, Users, Accessibility, HeartHandshake } from 'lucide-react';
import ScrollFadeIn from '../../components/ScrollFadeIn';
import SectionHeading from '../../components/SectionHeading';

const cards = [
  {
    icon: Home,
    title: 'Low-Income Families',
    description: 'Affordable assistance to help you get the coverage you deserve.',
  },
  {
    icon: Users,
    title: 'Minority Communities',
    description: 'Culturally sensitive support in a language you understand.',
  },
  {
    icon: Accessibility,
    title: 'Seniors & Disabled Individuals',
    description: 'Patient, step-by-step help with every form and deadline.',
  },
  {
    icon: HeartHandshake,
    title: 'People Facing Life Challenges',
    description: 'Emotional support and guidance when life gets overwhelming.',
  },
];

export default function WhoWeHelpSection() {
  return (
    <section className="py-20 md:py-28 bg-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollFadeIn>
          <SectionHeading
            title="We're Here for You"
            subtitle="No matter who you are or what you're going through, Insuralink Services is ready to help."
          />
        </ScrollFadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, i) => (
            <ScrollFadeIn key={card.title} delay={i * 0.1}>
              <div className="bg-white rounded-xl p-6 h-full border border-warm-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
                <div className="w-14 h-14 rounded-xl bg-teal-50 flex items-center justify-center mb-5 group-hover:bg-teal-400 transition-colors duration-300">
                  <card.icon
                    size={28}
                    className="text-teal-400 group-hover:text-white transition-colors duration-300"
                  />
                </div>
                <h3 className="font-heading font-bold text-lg text-navy-700 mb-2">
                  {card.title}
                </h3>
                <p className="text-warm-gray-500 text-sm leading-relaxed">
                  {card.description}
                </p>
              </div>
            </ScrollFadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
