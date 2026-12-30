import { profile } from '@/data/profile';

export default function AboutSection() {
  return (
    <div className="space-y-10">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">
          About Me
        </p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
          Background &amp; Journey
        </h2>
        <p className="text-zinc-400 text-sm sm:text-base">
          Blending full-stack engineering, student community leadership, and creative visual storytelling.
        </p>
      </div>

      {/* Top Bento Row: Bio + Resume */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* About Card */}
        <div className="lg:col-span-7 rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-sm p-7 sm:p-8 hover:border-violet-500/30 transition-all duration-300">
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">
            {profile.about.title}
          </h3>
          <p className="text-zinc-400 leading-relaxed text-sm sm:text-base mb-6">
            {profile.about.description}
          </p>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-3">
              Focus Areas &amp; Interests
            </h4>
            <div className="flex flex-wrap gap-2">
              {profile.about.interests.map((interest) => (
                <span
                  key={interest}
                  className="px-3.5 py-1.5 text-xs font-medium rounded-full bg-violet-500/10 text-violet-300 border border-violet-500/20"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Resume / CV Card */}
        <div className="lg:col-span-5 rounded-2xl border border-white/[0.08] bg-gradient-to-br from-violet-950/40 via-[#0e0e18] to-fuchsia-950/30 p-7 sm:p-8 hover:border-violet-500/30 transition-all duration-300 flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center mb-5 shadow-lg shadow-violet-500/25">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
              Curriculum Vitae
            </h3>
            <p className="text-zinc-400 text-sm leading-relaxed mb-6">
              Explore my complete engineering background, shipped healthcare &amp; enterprise systems, and technical skill set in PDF format.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={profile.cvUrl}
              download
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-sm font-semibold hover:shadow-[0_0_24px_rgba(168,85,247,0.45)] transition-all duration-300"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              Download CV
            </a>
            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full border border-white/15 bg-white/[0.04] text-zinc-200 text-sm font-medium hover:bg-white/[0.08] transition-colors"
            >
              Preview
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Row: Experience & Education + Certificates */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Work Experience & Leadership */}
        <div className="lg:col-span-7 rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-sm p-7 sm:p-8 hover:border-violet-500/30 transition-all duration-300">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500" />
            Experience &amp; Leadership
          </h3>

          <div className="space-y-8">
            {profile.workExperience.map((exp, index) => {
              const isGoogle = exp.company === 'Google';
              return (
                <div
                  key={index}
                  className={`relative pl-5 border-l ${
                    isGoogle ? 'border-sky-400/50' : 'border-violet-500/30'
                  }`}
                >
                  <span
                    className={`absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full ${
                      isGoogle
                        ? 'bg-gradient-to-r from-[#4285F4] via-[#EA4335] to-[#34A853]'
                        : 'bg-violet-500'
                    }`}
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <h4 className="text-base sm:text-lg font-semibold text-white">
                      {exp.role}
                    </h4>
                    {exp.badge && (
                      <span
                        className={`px-2.5 py-0.5 text-[11px] font-medium rounded-full border ${
                          isGoogle
                            ? 'bg-sky-500/10 text-sky-300 border-sky-500/25'
                            : 'bg-violet-500/10 text-violet-300 border-violet-500/20'
                        }`}
                      >
                        {exp.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-medium text-violet-300/90 mb-2">
                    {exp.company} <span className="text-zinc-500">•</span>{' '}
                    <span className="text-zinc-400 font-normal">{exp.period}</span>
                  </p>
                  <p className="text-zinc-400 text-sm mb-3 leading-relaxed">
                    {exp.description}
                  </p>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-zinc-400 text-sm leading-relaxed">
                        <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-violet-400/80 mt-2" />
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* Education & Certificates */}
        <div className="lg:col-span-5 space-y-6">
          {/* Education Card */}
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-sm p-7 sm:p-8 hover:border-fuchsia-500/30 transition-all duration-300">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-fuchsia-500" />
              Education
            </h3>

            <div className="space-y-5">
              {profile.education.map((edu, index) => (
                <div key={index} className="relative pl-5 border-l border-fuchsia-500/30">
                  <span className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-fuchsia-500" />
                  <h4 className="text-base sm:text-lg font-semibold text-white">
                    {edu.degree}
                  </h4>
                  <p className="text-fuchsia-300 text-sm font-medium mt-0.5">
                    {edu.school}
                  </p>
                  <p className="text-zinc-500 text-xs mt-1 mb-2.5">{edu.period}</p>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-3">
                    {edu.description}
                  </p>
                  {edu.highlights && (
                    <div className="flex flex-wrap gap-1.5">
                      {edu.highlights.map((item) => (
                        <span
                          key={item}
                          className="px-2.5 py-1 text-[11px] rounded-md bg-white/[0.04] text-zinc-300 border border-white/[0.07]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Certificates Card */}
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-sm p-7 sm:p-8 hover:border-rose-500/30 transition-all duration-300">
            <h3 className="text-xl font-bold text-white mb-5 flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
              Certificates
            </h3>

            <div className="space-y-3.5">
              {profile.certificates.map((cert, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 hover:border-violet-500/35 hover:bg-white/[0.04] transition-all duration-200"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="font-semibold text-white text-sm">
                        {cert.title}
                      </h4>
                      <p className="text-zinc-400 text-xs mt-0.5">
                        {cert.issuer} • {cert.date}
                      </p>
                    </div>
                    {cert.url && (
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-shrink-0 inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-violet-500/15 text-violet-300 border border-violet-500/30 hover:bg-violet-500/25 hover:text-white transition-colors"
                      >
                        {cert.credentialLabel || 'View'}
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                          />
                        </svg>
                      </a>
                    )}
                  </div>
                  <p className="text-zinc-500 text-xs mt-2 leading-relaxed">
                    {cert.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
