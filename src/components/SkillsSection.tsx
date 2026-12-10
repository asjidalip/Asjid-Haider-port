import { SKILL_GROUPS } from '../data/portfolioData';

export function SkillsSection() {
  return (
    <section id="skills" className="py-14 md:py-20 border-b border-zinc-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl mb-10 md:mb-12">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111315]">
            03. Technical Capabilities
          </h2>
          <p className="mt-3 text-sm sm:text-base text-zinc-600 leading-relaxed">
            Core tools and engineering fundamentals applied across security analysis, test automation, and web application builds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_GROUPS.map((group, index) => (
            <div
              key={group.id}
              className="bg-white border border-zinc-200 rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between gap-3 pb-3 border-b border-zinc-200">
                  <h3 className="font-display text-base sm:text-lg font-semibold text-[#111315]">
                    {group.category}
                  </h3>
                  <span className="font-mono text-xs text-zinc-400 tabular-nums shrink-0">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <p className="mt-4 font-mono text-xs sm:text-[13px] text-[#111315] leading-relaxed">
                  {group.items.join(' · ')}
                </p>
              </div>

              <p className="mt-5 pt-3 border-t border-zinc-100 text-xs sm:text-sm text-zinc-500 leading-relaxed">
                {group.focusNote}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
