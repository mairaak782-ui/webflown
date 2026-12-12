import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen } from 'lucide-react';
import { useState } from 'react';
import { studioConfig } from '../config/studioConfig';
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
    <section id="blog" className="border-b border-[#33211C] bg-[#18100E] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] text-[#FFA03A]">
              {studioConfig.blog.sectionLabel}
            </p>
            <h2 className="mt-4 font-editorial text-3xl font-medium leading-[1.12] text-[#FFF8F2] sm:text-4xl lg:text-[2.85rem]">
              {studioConfig.blog.heading}
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#CBB5A8] sm:text-base">
            {studioConfig.blog.subheading}
          </p>
        </div>

        {/* 3 Article Selection Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {articles.map((article, idx) => {
            const isActive = idx === activeIndex;
            return (
              <article
                key={article.id}
                className={`flex flex-col justify-between rounded-2xl border p-7 transition-colors duration-200 ${
                  isActive
                    ? 'border-[#FF551A] bg-[#0E0908]'
                    : 'border-[#33211C] bg-[#0E0908]/75 hover:border-[#FFA03A]/60'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#FFA03A]">
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#CBB5A8]">{article.readTime}</span>
                  </div>

                  <h3 className="mt-4 font-editorial text-2xl font-medium leading-snug text-[#FFF8F2]">
                    {article.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#CBB5A8]">{article.excerpt}</p>
                </div>

                <div className="mt-6 border-t border-[#33211C] pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`inline-flex cursor-pointer items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase transition-colors ${
                      isActive ? 'text-[#FF551A]' : 'text-[#FFF8F2] hover:text-[#FFA03A]'
                    }`}
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{isActive ? 'Currently Reading' : 'Read Article'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Full Readable Article Reader with Back/Forward & Internal Links */}
        <article className="mt-10 rounded-2xl border border-[#33211C] bg-[#0E0908] p-7 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#33211C] pb-6">
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#CBB5A8]">
              <span className="font-medium text-[#FFA03A]">{currentArticle.category}</span>
              <span aria-hidden="true">·</span>
              <span>{currentArticle.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>Published {currentArticle.publishedDate}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrevArticle}
                aria-label="Previous blog article"
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-[#33211C] bg-[#18100E] px-4 py-1.5 text-xs font-medium text-[#FFF8F2] transition-colors hover:border-[#FF551A]"
              >
                <ArrowLeft className="h-3.5 w-3.5 text-[#FFA03A]" aria-hidden="true" />
                <span>Back</span>
              </button>

              <span className="font-mono text-xs text-[#CBB5A8] tabular-nums">
                0{activeIndex + 1} / 0{articles.length}
              </span>

              <button
                type="button"
                onClick={handleNextArticle}
                aria-label="Next blog article"
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full bg-[#FF551A] px-4 py-1.5 text-xs font-semibold text-[#FFF8F2] transition-colors hover:bg-[#FFA03A] hover:text-[#0E0908]"
              >
                <span>Forward</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <h3 className="mt-7 font-editorial text-3xl font-medium leading-tight text-[#FFF8F2] sm:text-4xl">
            {currentArticle.title}
          </h3>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {currentArticle.sections.map((sec) => (
              <div key={sec.heading} className="space-y-2.5">
                <h4 className="font-editorial text-xl font-medium text-[#FFA03A]">
                  {sec.heading}
                </h4>
                <p className="text-sm leading-relaxed text-[#CBB5A8]">{sec.body}</p>
              </div>
            ))}
          </div>

          {/* SEO Internal Links */}
          <div className="mt-8 border-t border-[#33211C] pt-6">
            <p className="text-xs font-medium tracking-[0.16em] text-[#CBB5A8] uppercase">
              Related Guides &amp; Next Steps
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
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#33211C] bg-[#18100E] px-4 py-2 text-xs font-medium text-[#FFF8F2] transition-colors hover:border-[#FF551A] hover:text-[#FFA03A]"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#FF551A]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </article>

        <SectionStepControls
          prevId="process"
          prevLabel="Process"
          nextId="faqs"
          nextLabel="FAQs"
        />
      </div>
    </section>
  );
}
