import { useEffect } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import PageHero from '../components/PageHero';
import ScrollFadeIn from '../components/ScrollFadeIn';
import SectionHeading from '../components/SectionHeading';
import { articles } from '../data/resources';

export default function Resources() {
  useEffect(() => {
    document.title = 'Resources & Guides — Insuralink Services';
  }, []);

  return (
    <>
      <PageHero
        title="Resources and Guides"
        subtitle="Simple, helpful information to help you understand your insurance options."
      />

      <section className="py-20 md:py-28 bg-cream-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollFadeIn>
            <SectionHeading
              title="Helpful Articles"
              subtitle="We write guides in plain, simple language so everyone can understand their insurance options."
            />
          </ScrollFadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {articles.map((article, i) => (
              <ScrollFadeIn key={article.title} delay={i * 0.1}>
                <article className="bg-white rounded-xl overflow-hidden border border-warm-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group h-full flex flex-col">
                  <div className="h-48 bg-gradient-to-br from-navy-700 to-teal-600 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(212,167,69,0.15),_transparent_60%)]" />
                    <BookOpen size={48} className="text-white/30" strokeWidth={1.2} />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="px-3 py-1 bg-teal-50 text-teal-500 text-xs font-semibold rounded-full">
                        {article.category}
                      </span>
                      <span className="text-warm-gray-400 text-xs">{article.date}</span>
                    </div>
                    <h3 className="font-heading font-bold text-lg text-navy-700 mb-3 group-hover:text-teal-500 transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-warm-gray-500 text-sm leading-relaxed flex-1">
                      {article.excerpt}
                    </p>
                    <div className="mt-4 pt-4 border-t border-warm-gray-100">
                      <span className="inline-flex items-center gap-1.5 text-teal-400 font-semibold text-sm group-hover:gap-2.5 transition-all">
                        Read More <ArrowRight size={16} />
                      </span>
                    </div>
                  </div>
                </article>
              </ScrollFadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
