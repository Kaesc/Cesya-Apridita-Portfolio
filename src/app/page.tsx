import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import SkillsSection from '@/components/sections/SkillsSection';
import ContactSection from '@/components/sections/ContactSection';
import { profile } from '@/data/profile';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#07070d] text-zinc-100">
      {/* Subtle Ambient Background */}
      <div className="pointer-events-none fixed inset-0 bg-grid-pattern opacity-70" />
      <div className="pointer-events-none fixed -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full bg-gradient-to-r from-violet-600/15 via-fuchsia-600/10 to-sky-500/15 blur-3xl" />

      <main className="relative z-10">
        <section id="hero" className="min-h-[calc(100vh-72px)] flex items-center py-16 md:py-24">
          <HeroSection />
        </section>

        <section id="about" className="py-24 md:py-28 px-4 border-t border-white/[0.06]">
          <div className="max-w-6xl mx-auto">
            <AboutSection />
          </div>
        </section>

        <section id="projects" className="py-24 md:py-28 px-4 border-t border-white/[0.06]">
          <div className="max-w-6xl mx-auto">
            <ProjectsSection />
          </div>
        </section>

        <section id="skills" className="py-24 md:py-28 px-4 border-t border-white/[0.06]">
          <div className="max-w-6xl mx-auto">
            <SkillsSection />
          </div>
        </section>

        <section id="contact" className="py-24 md:py-28 px-4 border-t border-white/[0.06]">
          <div className="max-w-6xl mx-auto">
            <ContactSection />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/[0.06] py-8 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
          <p>
            © {new Date().getFullYear()} {profile.name}. Built with Next.js & Tailwind CSS.
          </p>
          <div className="flex items-center gap-6">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-200 transition-colors"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-200 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="hover:text-zinc-200 transition-colors"
            >
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
