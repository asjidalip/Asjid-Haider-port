import { useState } from 'react';
import { CERTIFICATIONS, EDUCATION, CertificationItem } from '../data/portfolioData';

type FilterCategory = 'All' | CertificationItem['category'];

const FILTER_OPTIONS: FilterCategory[] = [
  'All',
  'Cybersecurity & SOC',
  'Networking',
  'Development',
];

export function CredentialsSection() {
  const [selectedFilter, setSelectedFilter] = useState<FilterCategory>('All');

  const filteredCerts =
    selectedFilter === 'All'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((cert) => cert.category === selectedFilter);

  return (
    <section id="credentials" className="py-14 md:py-20 border-b border-zinc-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column: Education & Degree */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111315]">
                04. Education &amp; Credentials
              </h2>
              <p className="mt-3 text-sm sm:text-base text-zinc-600 leading-relaxed">
                Academic computer science foundation paired with specialized training in cybersecurity, SOC operations, networking, and web development.
              </p>
            </div>

            <div className="bg-[#FAFAFA] border border-zinc-200 rounded-2xl p-5 sm:p-6">
              <p className="text-xs font-medium text-[#2563EB] mb-1.5">
                Undergraduate Degree
              </p>
              <h3 className="font-display text-lg font-semibold text-[#111315]">
                {EDUCATION.degree}
              </h3>
              <p className="mt-1.5 text-sm text-zinc-700">{EDUCATION.institution}</p>
              <p className="mt-3 font-mono text-xs text-zinc-500 tabular-nums">
                {EDUCATION.period}
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Filterable Certifications */}
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-zinc-100 rounded-lg mb-6 w-fit max-w-full">
              {FILTER_OPTIONS.map((option) => {
                const count =
                  option === 'All'
                    ? CERTIFICATIONS.length
                    : CERTIFICATIONS.filter((c) => c.category === option).length;
                const isActive = selectedFilter === option;

                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSelectedFilter(option)}
                    className={`px-3 py-2 min-h-[38px] text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                      isActive
                        ? 'bg-white text-[#111315] shadow-xs'
                        : 'text-zinc-600 hover:text-[#111315]'
                    }`}
                  >
                    <span>{option}</span>
                    <span className="ml-1.5 font-mono text-[11px] text-zinc-400 tabular-nums">
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="divide-y divide-zinc-200 border-t border-b border-zinc-200">
              {filteredCerts.map((cert) => (
                <div
                  key={cert.id}
                  className="py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-6"
                >
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-base font-semibold text-[#111315]">
                      {cert.title}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs sm:text-sm text-zinc-500">
                      <span>{cert.issuer}</span>
                      <span aria-hidden="true">·</span>
                      <span>{cert.category}</span>
                    </div>
                  </div>

                  {cert.period && (
                    <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap shrink-0">
                      {cert.period}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
