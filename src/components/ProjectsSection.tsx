import { useState, useEffect } from 'react';
import { ArrowUpRight, X, Maximize2 } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { ProjectSchematic } from './ProjectSchematics';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="py-14 md:py-20 border-b border-zinc-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10 md:mb-12">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111315]">
              02. Selected Projects
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-600 leading-relaxed max-w-xl">
              Practical implementations across Playwright web UI automation and React/Node.js real-time client-server architecture.
            </p>
          </div>
          <a
            href="https://github.com/asjidalip"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>View GitHub Repositories</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="bg-[#FAFAFA] border border-zinc-200 rounded-2xl p-5 sm:p-7 flex flex-col justify-between transition-colors hover:border-zinc-300"
            >
              <div>
                <p className="text-xs font-medium text-zinc-500 mb-2">
                  {project.category}
                </p>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#111315] tracking-tight">
                  {project.title}
                </h3>

                <div className="mt-5">
                  <ProjectSchematic type={project.visualType} />
                </div>

                <p className="mt-5 text-sm sm:text-[15px] text-zinc-600 leading-relaxed">
                  {project.summary}
                </p>

                <div className="mt-5 pt-4 border-t border-zinc-200">
                  <p className="text-xs font-medium text-zinc-500 mb-2">Key Coverage</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs sm:text-sm text-zinc-700">
                    {project.coverageAreas.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span aria-hidden="true" className="text-zinc-400">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-4">
                <div className="font-mono text-xs text-zinc-500 flex flex-wrap items-center gap-x-2 gap-y-1">
                  {project.technologies.map((tech, idx) => (
                    <span key={tech} className="inline-flex items-center gap-2">
                      {idx > 0 && <span aria-hidden="true">·</span>}
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] text-xs font-medium text-[#111315] bg-white border border-zinc-300 hover:border-[#2563EB] hover:text-[#2563EB] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Inspect Architecture</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#2563EB] mb-1">
                  {selectedProject.category}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-display text-xl sm:text-2xl font-bold text-[#111315] tracking-tight"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project architecture view"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-zinc-200 text-zinc-600 hover:text-[#111315] hover:bg-zinc-100 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-5">
              <ProjectSchematic type={selectedProject.visualType} />
            </div>

            <p className="mt-5 text-sm sm:text-base text-zinc-600 leading-relaxed">
              {selectedProject.summary}
            </p>

            <div className="mt-6 border-t border-zinc-200 divide-y divide-zinc-200">
              {selectedProject.architectureHighlights.map((item) => (
                <div key={item.label} className="py-3.5">
                  <p className="text-sm font-semibold text-[#111315]">{item.label}</p>
                  <p className="mt-1 text-sm text-zinc-600 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-4">
              <div className="font-mono text-xs text-zinc-500 flex flex-wrap items-center gap-x-2 gap-y-1">
                {selectedProject.technologies.map((tech, idx) => (
                  <span key={tech} className="inline-flex items-center gap-2">
                    {idx > 0 && <span aria-hidden="true">·</span>}
                    <span>{tech}</span>
                  </span>
                ))}
              </div>

              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] text-xs sm:text-sm font-medium text-white bg-[#111315] hover:bg-[#2563EB] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>Open GitHub Profile</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
