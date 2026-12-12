import {
  Code2,
  Database,
  FileText,
  Layers,
  MonitorSmartphone,
  Search,
  Sparkles,
} from 'lucide-react';
import { studioConfig } from '../config/studioConfig';
import { SectionStepControls } from './SectionNavButtons';

const CAPABILITY_ICONS = [
  Code2,
  Database,
  MonitorSmartphone,
  Search,
  FileText,
  Layers,
];

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-[#33211C] bg-[#0E0908] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.22em] text-[#FFA03A]">
            {studioConfig.skills.sectionLabel}
          </p>
          <h2 className="mt-4 font-editorial text-3xl font-medium leading-[1.12] text-[#FFF8F2] sm:text-4xl lg:text-[2.85rem]">
            {studioConfig.skills.heading}
          </h2>
        </div>

        {/* 6 Core Disciplines */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {studioConfig.skills.capabilities.map((skill, index) => {
            const Icon = CAPABILITY_ICONS[index % CAPABILITY_ICONS.length];
            return (
              <div
                key={skill.title}
                className="rounded-2xl border border-[#33211C] bg-[#18100E] p-7 transition-colors duration-200 hover:border-[#FF551A]/60"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#33211C] bg-[#0E0908] text-[#FFA03A]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-editorial text-2xl font-medium text-[#FFF8F2]">
                  {skill.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#CBB5A8]">{skill.detail}</p>
              </div>
            );
          })}
        </div>

        {/* Working Tools */}
        <div className="mt-12 rounded-2xl border border-[#33211C] bg-[#18100E] p-7 sm:p-9">
          <div className="flex items-center gap-2.5 border-b border-[#33211C] pb-5">
            <Sparkles className="h-4 w-4 text-[#FFA03A]" aria-hidden="true" />
            <p className="text-xs font-medium tracking-[0.2em] text-[#FFA03A] uppercase">
              {studioConfig.skills.toolsHeading}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {studioConfig.skills.tools.map((tool) => (
              <div key={tool.name} className="rounded-xl border border-[#33211C] bg-[#0E0908] p-5">
                <p className="font-editorial text-xl font-medium text-[#FFF8F2]">{tool.name}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#CBB5A8]">{tool.role}</p>
              </div>
            ))}
          </div>
        </div>

        <SectionStepControls
          prevId="portfolio"
          prevLabel="Portfolio"
          nextId="why-webflown"
          nextLabel="Why Webflown"
        />
      </div>
    </section>
  );
}
