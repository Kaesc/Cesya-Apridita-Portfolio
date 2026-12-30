import { profile } from '@/data/profile';
import Image from 'next/image';

export default function HeroSection() {
  return (
    <div className="max-w-6xl mx-auto px-4 w-full">
      <div className="grid lg:grid-cols-12 gap-12 items-center">
        {/* Left Column - Text */}
        <div className="lg:col-span-7 space-y-6 animate-slideUp">
          {/* Role Badges */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/[0.06] border border-white/[0.12] text-zinc-100 backdrop-blur-md">
              <span className="flex items-center gap-1" aria-hidden="true">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4285F4]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#EA4335]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#FBBC05]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#34A853]" />
              </span>
              {profile.ambassadorRole}
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {profile.title}
            </span>
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-bold tracking-tight text-white leading-[1.08]">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-rose-400 bg-clip-text text-transparent">
                {profile.name}
              </span>
            </h1>
            <p className="text-lg sm:text-xl font-medium text-zinc-300">
              {profile.headline}
            </p>
          </div>

          <p className="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-2xl">
            {profile.bio}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-600 to-rose-500 text-white text-sm font-semibold hover:shadow-[0_0_32px_rgba(168,85,247,0.45)] transition-all duration-300 hover:-translate-y-0.5"
            >
              View Projects
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/15 bg-white/[0.03] text-zinc-100 text-sm font-semibold hover:border-violet-400/50 hover:bg-violet-500/10 transition-all duration-300"
            >
              Get in Touch
            </a>
            <div className="flex items-center gap-2 ml-1">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-11 h-11 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-zinc-300 hover:text-white hover:border-white/30 hover:bg-white/[0.08] transition-all"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-11 h-11 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-zinc-300 hover:text-white hover:border-white/30 hover:bg-white/[0.08] transition-all"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Highlights Strip */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/[0.08] max-w-xl">
            <div>
              <p className="text-2xl font-bold text-white">5+</p>
              <p className="text-xs text-zinc-400 mt-0.5">Shipped Projects</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">20+</p>
              <p className="text-xs text-zinc-400 mt-0.5">RESTful APIs</p>
            </div>
            <div>
              <p className="text-2xl font-bold bg-gradient-to-r from-[#4285F4] via-[#EA4335] to-[#34A853] bg-clip-text text-transparent">
                GSA
              </p>
              <p className="text-xs text-zinc-400 mt-0.5">Google Student Ambassador</p>
            </div>
          </div>
        </div>

        {/* Right Column - Portrait */}
        <div className="lg:col-span-5 flex justify-center animate-slideUp">
          <div className="relative w-72 h-80 sm:w-80 sm:h-96 group">
            {/* Ambient Glow */}
            <div className="absolute -inset-2 bg-gradient-to-tr from-violet-600/40 via-fuchsia-500/30 to-sky-500/30 rounded-3xl blur-2xl opacity-50 group-hover:opacity-75 transition-opacity duration-500" />

            {/* Portrait Container */}
            <div className="relative w-full h-full rounded-3xl overflow-hidden border border-white/15 bg-zinc-900 shadow-2xl">
              <Image
                src={profile.image}
                alt={profile.name}
                fill
                sizes="(max-width: 640px) 288px, 320px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07070d]/85 via-transparent to-transparent" />

              {/* Bottom Floating Info */}
              <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-black/55 backdrop-blur-md border border-white/10">
                <p className="text-xs font-medium text-zinc-300 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-violet-400" />
                  Based in Bogor, Indonesia
                </p>
                <p className="text-[11px] text-zinc-400 mt-1">
                  Next.js • Golang • Laravel • MySQL
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
