import { EXPERIENCES } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section id="experience" className="py-14 md:py-20 border-b border-zinc-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Sticky/Anchor Column */}
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111315]">
              01. Experience
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-600 leading-relaxed max-w-sm">
              Hands-on industry internships spanning cybersecurity practices, full-cycle web development, and organizational operations.
            </p>
          </div>

          {/* Right Editorial List */}
          <div className="lg:col-span-8 divide-y divide-zinc-200 border-t border-b border-zinc-200">
            {EXPERIENCES.map((exp) => (
              <article key={exp.id} className="py-6 sm:py-8 first:pt-6 last:pb-6">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-[#111315]">
                    {exp.role}
                  </h3>
                  <span className="font-mono text-xs sm:text-sm text-zinc-500 tabular-nums whitespace-nowrap shrink-0">
                    {exp.period}
                  </span>
                </div>

                <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-zinc-600">
                  <span className="font-medium text-[#111315]">{exp.organization}</span>
                  <span aria-hidden="true" className="text-zinc-400">·</span>
                  <span>{exp.track}</span>
                </div>

                <ul className="mt-4 space-y-2 text-sm sm:text-[15px] text-zinc-600 leading-relaxed">
                  {exp.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="text-zinc-400 select-none mt-0.5">
                        —
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
