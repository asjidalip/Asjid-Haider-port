import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { CredentialsSection } from './components/CredentialsSection';
import { ContactSection } from './components/ContactSection';
import { PROFILE } from './data/portfolioData';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#111315]">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <CredentialsSection />
        <ContactSection />
      </main>

      <footer className="border-t border-zinc-200 bg-white py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-zinc-500">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-medium text-[#111315]">{PROFILE.name}</span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE.location}</span>
            <span aria-hidden="true">·</span>
            <span>Languages: {PROFILE.languages.join(', ')}</span>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#111315] transition-colors"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#111315] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.resumePdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#111315] transition-colors"
            >
              Resume PDF
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
