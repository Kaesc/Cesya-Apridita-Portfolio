import { skills } from '@/data/skills';

const technicalGroups = [
  {
    label: 'Languages',
    items: skills.technical.languages,
    dot: 'bg-violet-400',
    pill: 'bg-violet-500/10 text-violet-300 border-violet-500/20 hover:border-violet-400/50 hover:bg-violet-500/20',
  },
  {
    label: 'Frontend',
    items: skills.technical.frontend,
    dot: 'bg-fuchsia-400',
    pill: 'bg-fuchsia-500/10 text-fuchsia-300 border-fuchsia-500/20 hover:border-fuchsia-400/50 hover:bg-fuchsia-500/20',
  },
  {
    label: 'Backend',
    items: skills.technical.backend,
    dot: 'bg-rose-400',
    pill: 'bg-rose-500/10 text-rose-300 border-rose-500/20 hover:border-rose-400/50 hover:bg-rose-500/20',
  },
  {
    label: 'Database & Data Engineering',
    items: skills.technical.database,
    dot: 'bg-sky-400',
    pill: 'bg-sky-500/10 text-sky-300 border-sky-500/20 hover:border-sky-400/50 hover:bg-sky-500/20',
  },
  {
    label: 'Tools & Platforms',
    items: skills.technical.tools,
    dot: 'bg-zinc-400',
    pill: 'bg-white/[0.04] text-zinc-300 border-white/10 hover:border-white/25 hover:bg-white/[0.08]',
  },
];

export default function SkillsSection() {
  return (
    <div className="space-y-12">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">
          Capabilities
        </p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
          Skills &amp; Tech Stack
        </h2>
        <p className="text-zinc-400 text-sm sm:text-base">
          Technologies and creative disciplines I use to design, build, and ship reliable digital products.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Technical Skills */}
        <div className="lg:col-span-8 rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-sm p-7 sm:p-8 hover:border-violet-500/30 transition-all duration-300">
          <h3 className="text-xl sm:text-2xl font-bold mb-6 bg-gradient-to-r from-violet-400 via-fuchsia-400 to-rose-400 bg-clip-text text-transparent">
            Software Engineering
          </h3>

          <div className="space-y-6">
            {technicalGroups.map((group) => (
              <div key={group.label}>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3 flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${group.dot}`} />
                  {group.label}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className={`px-3.5 py-1.5 text-sm font-medium rounded-full border transition-all duration-200 ${group.pill}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Creative & Community Skills */}
        <div className="lg:col-span-4 rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-sm p-7 sm:p-8 hover:border-fuchsia-500/30 transition-all duration-300 flex flex-col justify-between space-y-6">
          <div className="space-y-6">
            <h3 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-fuchsia-400 to-rose-400 bg-clip-text text-transparent">
              Creative &amp; Visuals
            </h3>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-violet-400" />
                Photography
              </h4>
              <div className="flex flex-wrap gap-2">
                {skills.photography.specializations.map((skill) => (
                  <span
                    key={skill}
                    className="px-3.5 py-1.5 text-sm font-medium rounded-full bg-violet-500/10 text-violet-300 border border-violet-500/20"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-fuchsia-400" />
                Craft &amp; Direction
              </h4>
              <div className="flex flex-wrap gap-2">
                {skills.photography.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3.5 py-1.5 text-sm font-medium rounded-full bg-fuchsia-500/10 text-fuchsia-300 border border-fuchsia-500/20"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-gradient-to-br from-sky-500/10 via-transparent to-violet-500/10 p-4">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="flex items-center gap-1" aria-hidden="true">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4285F4]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#EA4335]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#FBBC05]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#34A853]" />
              </span>
              <span className="text-xs font-semibold text-white">Community Leadership</span>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Active Google Student Ambassador—bridging campus developers with modern tools, workshops, and collaborative tech learning.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
