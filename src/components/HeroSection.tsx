import { useState } from 'react';
import { ArrowUpRight, Shield, TerminalSquare, Layers } from 'lucide-react';
import { DISCIPLINE_PREVIEWS, KEY_METRICS, PROFILE } from '../data/portfolioData';

const TAB_ICONS = {
  security: Shield,
  testing: TerminalSquare,
  development: Layers,
} as const;

export function HeroSection() {
  const [activeDiscipline, setActiveDiscipline] = useState<'security' | 'testing' | 'development'>('security');
  const current =
    DISCIPLINE_PREVIEWS.find((item) => item.id === activeDiscipline) ?? DISCIPLINE_PREVIEWS[0];

  return (
    <section id="top" className="pt-10 pb-14 md:pt-16 md:pb-20 border-b border-zinc-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Typographic Hierarchy & Primary CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs sm:text-sm font-medium text-zinc-500 mb-4">
                {PROFILE.kicker}
              </p>

              <h1
                className="font-display font-bold tracking-tight text-[#111315] leading-[1.08] max-w-2xl"
                style={{
                  fontSize: 'clamp(2.25rem, 4.1vw, 3.65rem)',
                  textWrap: 'balance',
                }}
              >
                {PROFILE.headline}
              </h1>

              <p className="mt-6 text-base sm:text-[17px] leading-relaxed text-zinc-600 max-w-2xl">
                {PROFILE.summary}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-200/80 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
              >
                <span>Get in Touch</span>
              </a>

              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-medium text-[#111315] bg-white border border-zinc-300 hover:border-zinc-400 hover:bg-zinc-50 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                <span>Explore Projects</span>
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2 py-2.5 min-h-[44px] text-sm font-medium text-zinc-600 hover:text-[#111315] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{PROFILE.githubHandle}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Discipline Blueprint Panel */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="h-full bg-white border border-zinc-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
              <div>
                {/* Segmented Discipline Selector */}
                <div
                  role="tablist"
                  aria-label="Core engineering disciplines"
                  className="grid grid-cols-3 gap-1 p-1 bg-zinc-100 rounded-lg mb-6"
                >
                  {DISCIPLINE_PREVIEWS.map((tab) => {
                    const Icon = TAB_ICONS[tab.id];
                    const isActive = tab.id === activeDiscipline;
                    return (
                      <button
                        key={tab.id}
                        role="tab"
                        type="button"
                        aria-selected={isActive}
                        onClick={() => setActiveDiscipline(tab.id)}
                        className={`flex items-center justify-center gap-1.5 px-2 py-2 min-h-[40px] text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                          isActive
                            ? 'bg-white text-[#111315] shadow-xs'
                            : 'text-zinc-600 hover:text-[#111315]'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span className="truncate">{tab.id === 'security' ? 'Security' : tab.id === 'testing' ? 'Testing' : 'Web Dev'}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Discipline Header */}
                <p className="text-xs font-medium text-[#2563EB] mb-1.5">
                  {current.label}
                </p>
                <h2 className="font-display text-lg sm:text-xl font-semibold text-[#111315] tracking-tight">
                  {current.heading}
                </h2>
                <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
                  {current.summary}
                </p>

                {/* Workflow Steps */}
                <div className="mt-5 border-t border-zinc-200 divide-y divide-zinc-200">
                  {current.workflowSteps.map((item) => (
                    <div key={item.step} className="py-3 flex items-start gap-3">
                      <span className="font-mono text-xs text-zinc-400 tabular-nums pt-0.5 shrink-0">
                        {item.step}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#111315]">
                          {item.title}
                        </p>
                        <p className="text-xs text-zinc-600 leading-relaxed mt-0.5">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Clean Unboxed Toolkit Footer */}
              <div className="mt-4 pt-4 border-t border-zinc-200 text-xs text-zinc-500 font-mono flex flex-wrap items-center gap-x-2 gap-y-1">
                {current.toolkit.map((tool, index) => (
                  <span key={tool} className="inline-flex items-center gap-2">
                    {index > 0 && <span aria-hidden="true">·</span>}
                    <span>{tool}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Key Metrics Strip Below Hero Split */}
        <div className="mt-10 md:mt-14 pt-8 border-t border-zinc-200 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {KEY_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#111315] tabular-nums tracking-tight">
                {metric.value}
              </p>
              <p className="text-sm font-medium text-[#111315]">{metric.label}</p>
              <p className="text-xs text-zinc-500">{metric.context}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
