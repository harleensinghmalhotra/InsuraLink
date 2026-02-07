import ScrollFadeIn from '../../components/ScrollFadeIn';
import StatCounter from '../../components/StatCounter';
import { stats } from '../../data/testimonials';

export default function ImpactSection() {
  return (
    <section className="py-20 md:py-28 bg-gradient-to-br from-navy-700 to-navy-800 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(42,157,143,0.15),_transparent_70%)]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollFadeIn>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat) => (
              <StatCounter key={stat.label} {...stat} />
            ))}
          </div>
        </ScrollFadeIn>
      </div>
    </section>
  );
}
