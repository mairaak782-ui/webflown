import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen } from 'lucide-react';
import { useState } from 'react';
import { studioConfig } from '../config/studioConfig';
import { ScrollReveal } from './ScrollReveal';
import { scrollToSectionId, SectionStepControls } from './SectionNavButtons';

export function BlogSection() {
  const articles = studioConfig.blog.articles;
  const [activeIndex, setActiveIndex] = useState(0);
  const currentArticle = articles[activeIndex] || articles[0];

  const handlePrevArticle = () => {
    setActiveIndex((prev) => (prev - 1 + articles.length) % articles.length);
  };

  const handleNextArticle = () => {
    setActiveIndex((prev) => (prev + 1) % articles.length);
  };

  return (
    <section
      id="blog"
      className="border-b border-[#35231D] bg-[#24130F] py-20 text-[#F5EFE7] lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <ScrollReveal direction="up">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-[0.22em] text-[#F15A24] uppercase">
                {studioConfig.blog.sectionLabel}
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold leading-[1.12] tracking-[-0.02em] text-[#FFFFFF] sm:text-4xl lg:text-[2.75rem]">
                {studioConfig.blog.heading}
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#D7AD83] sm:text-base">
              {studioConfig.blog.subheading}
            </p>
          </div>
        </ScrollReveal>

        {/* Two-Column Editorial Index + Reader */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: 5 Draft Editorial Topics */}
          <ScrollReveal direction="left" className="space-y-3 lg:col-span-5">
            {articles.map((article, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={article.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full cursor-pointer rounded-xl border p-5 text-left transition-colors ${
                    isActive
                      ? 'border-[#F15A24] bg-[#160D0A]'
                      : 'border-[#35231D] bg-[#160D0A]/55 hover:border-[#D7AD83]/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                    <span className={isActive ? 'text-[#F15A24]' : 'text-[#D7AD83]'}>
                      0{idx + 1} · {article.category}
                    </span>
                    <span className="text-[#D7AD83]/75">{article.statusTag}</span>
                  </div>
                  <h3 className="mt-2 font-display text-base font-semibold leading-snug text-[#FFFFFF] sm:text-lg">
                    {article.title}
                  </h3>
                </button>
              );
            })}
          </ScrollReveal>

          {/* Right: Interactive Article Reader */}
          <ScrollReveal direction="right" delay={70} className="lg:col-span-7">
            <article className="flex h-full flex-col justify-between rounded-2xl border border-[#35231D] bg-[#160D0A] p-7 sm:p-9">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#35231D] pb-5">
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-[#D7AD83]">
                    <BookOpen className="h-3.5 w-3.5 text-[#F15A24]" aria-hidden="true" />
                    <span className="text-[#F15A24]">{currentArticle.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{currentArticle.readTime}</span>
                    <span aria-hidden="true">·</span>
                    <span>{currentArticle.statusTag}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrevArticle}
                      aria-label="Previous note"
                      className="inline-flex min-h-[38px] cursor-pointer items-center gap-1 rounded-lg border border-[#35231D] bg-[#24130F] px-3 py-1.5 text-xs font-medium text-[#F5EFE7] transition-colors hover:border-[#F15A24]"
                    >
                      <ArrowLeft className="h-3.5 w-3.5 text-[#D7AD83]" aria-hidden="true" />
                      <span>Back</span>
                    </button>

                    <span className="font-mono text-xs text-[#D7AD83] tabular-nums">
                      0{activeIndex + 1} / 0{articles.length}
                    </span>

                    <button
                      type="button"
                      onClick={handleNextArticle}
                      aria-label="Next note"
                      className="inline-flex min-h-[38px] cursor-pointer items-center gap-1 rounded-lg bg-[#F15A24] px-3 py-1.5 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#d84c1a]"
                    >
                      <span>Forward</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div key={currentArticle.id} className="animate-panel-enter">
                  <h3 className="mt-7 font-display text-2xl font-bold leading-snug text-[#FFFFFF] sm:text-3xl">
                    {currentArticle.title}
                  </h3>

                  <p className="mt-4 font-editorial text-xl italic leading-relaxed text-[#D7AD83]">
                    {currentArticle.excerpt}
                  </p>

                  <div className="mt-8 space-y-6 border-t border-[#35231D] pt-7">
                    {currentArticle.sections.map((sec) => (
                      <div key={sec.heading}>
                        <h4 className="font-display text-base font-bold text-[#F15A24]">
                          {sec.heading}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-[#F5EFE7]/85 sm:text-base">
                          {sec.body}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-[#35231D] pt-6">
                <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#D7AD83] uppercase">
                  Continue Exploring
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {currentArticle.relatedLinks.map((link) => (
                    <a
                      key={link.label}
                      href={`#${link.sectionId}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSectionId(link.sectionId);
                      }}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#35231D] bg-[#24130F] px-4 py-2 text-xs font-medium text-[#F5EFE7] transition-colors hover:border-[#F15A24] hover:text-[#FFFFFF]"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#F15A24]" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          </ScrollReveal>
        </div>

        <SectionStepControls
          prevId="testimonials"
          prevLabel="Testimonials"
          nextId="faqs"
          nextLabel="FAQs"
        />
      </div>
    </section>
  );
}
