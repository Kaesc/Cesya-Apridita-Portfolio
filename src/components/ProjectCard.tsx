import Image from "next/image";

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
  period?: string;
  isPhotography?: boolean;
  onDetailsClick?: () => void;
}

export default function ProjectCard({
  title,
  description,
  technologies,
  githubUrl,
  liveUrl,
  imageUrl,
  period,
  isPhotography = false,
  onDetailsClick,
}: ProjectCardProps) {
  return (
    <div
      className="group relative flex flex-col border border-white/[0.08] rounded-2xl overflow-hidden bg-white/[0.03] hover:bg-white/[0.05] hover:border-violet-500/40 hover:-translate-y-1 transition-all duration-300 cursor-pointer shadow-lg shadow-black/20"
      onClick={onDetailsClick}
    >
      {/* Image Section */}
      <div className="relative w-full overflow-hidden bg-zinc-900">
        {imageUrl ? (
          <div className={`relative w-full ${isPhotography ? 'aspect-[4/5]' : 'aspect-[16/10]'}`}>
            <Image
              src={imageUrl}
              alt={title}
              fill
              sizes={
                isPhotography
                  ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              }
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        ) : (
          <div className="w-full aspect-[16/10] bg-gradient-to-br from-violet-900/30 via-fuchsia-900/30 to-rose-900/30 flex items-center justify-center">
            <h3 className="text-xl font-bold text-white/90 px-4 text-center">{title}</h3>
          </div>
        )}

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#07070d]/90 via-[#07070d]/25 to-transparent" />

        {/* Period Pill */}
        {period && (
          <span className="absolute top-3 right-3 px-2.5 py-1 text-[11px] font-medium rounded-full bg-black/60 backdrop-blur-md text-zinc-200 border border-white/10">
            {period}
          </span>
        )}

        {/* Title Overlay for Photography */}
        {isPhotography && (
          <div className="absolute bottom-0 inset-x-0 p-4">
            <h3 className="text-base font-semibold text-white group-hover:text-violet-300 transition-colors">
              {title}
            </h3>
            <p className="text-xs text-zinc-300/80 line-clamp-1 mt-0.5">
              {description}
            </p>
          </div>
        )}
      </div>

      {/* Bottom Content (Software Cards) */}
      {!isPhotography && (
        <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
          <div className="space-y-2.5">
            <h3 className="text-lg font-bold text-white group-hover:text-violet-300 transition-colors">
              {title}
            </h3>
            <p className="text-zinc-400 text-sm line-clamp-2 leading-relaxed">
              {description}
            </p>
          </div>

          <div className="space-y-3 pt-1">
            {technologies.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {technologies.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-[11px] font-medium rounded-full bg-violet-500/10 text-violet-300 border border-violet-500/20"
                  >
                    {tech}
                  </span>
                ))}
                {technologies.length > 3 && (
                  <span className="px-2.5 py-1 text-[11px] font-medium rounded-full bg-white/[0.05] text-zinc-400 border border-white/10">
                    +{technologies.length - 3}
                  </span>
                )}
              </div>
            )}

            <div className="flex items-center justify-between pt-2 border-t border-white/[0.06]">
              <span className="text-xs font-medium text-zinc-400 group-hover:text-violet-300 transition-colors inline-flex items-center gap-1">
                View details
                <svg className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>

              {(githubUrl || liveUrl) && (
                <div className="flex gap-2">
                  {githubUrl && (
                    <a
                      href={githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="px-3 py-1 text-xs rounded-full border border-white/15 text-zinc-300 hover:border-violet-400/50 hover:text-white transition-colors"
                    >
                      GitHub
                    </a>
                  )}
                  {liveUrl && (
                    <a
                      href={liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="px-3 py-1 text-xs rounded-full bg-violet-500/20 text-violet-200 hover:bg-violet-500/30 transition-colors"
                    >
                      Live
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
