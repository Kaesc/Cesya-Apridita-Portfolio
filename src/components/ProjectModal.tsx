'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Project } from '@/data/projects';
import Image from 'next/image';

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: Project | null;
}

export default function ProjectModal({ isOpen, onClose, project }: ProjectModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!mounted || !isOpen || !project) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 animate-fadeIn"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />

      {/* Modal Container */}
      <div
        className="relative w-full max-w-2xl max-h-[82vh] overflow-y-auto bg-[#0d0d16] border border-white/12 rounded-2xl shadow-[0_0_60px_rgba(139,92,246,0.25)] animate-slideUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full bg-black/70 hover:bg-white/15 border border-white/15 text-zinc-300 hover:text-white transition-all duration-200 z-10 group"
          aria-label="Close modal"
        >
          <svg
            className="w-4 h-4 transition-transform group-hover:rotate-90 duration-200"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="p-5 sm:p-6 space-y-5">
          {/* Image Preview */}
          {project.image && (
            <div className="rounded-xl overflow-hidden border border-white/10 bg-black/60 flex items-center justify-center">
              {project.category === 'photography' ? (
                <Image
                  src={project.image}
                  alt={project.title}
                  width={1000}
                  height={750}
                  className="w-full max-h-[45vh] object-contain"
                />
              ) : (
                <div className="relative w-full h-48 sm:h-56">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 672px"
                    className="object-cover"
                  />
                </div>
              )}
            </div>
          )}

          {/* Header */}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 text-[11px] font-medium rounded-full bg-violet-500/15 text-violet-300 border border-violet-500/25 capitalize">
                {project.category}
              </span>
              {project.period && (
                <span className="text-zinc-400 text-xs font-medium">{project.period}</span>
              )}
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              {project.title}
            </h2>
          </div>

          {/* Technologies */}
          {project.technologies && project.technologies.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-xs font-medium rounded-full bg-white/[0.05] text-zinc-200 border border-white/10"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          {/* Description */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">
              Overview
            </h3>
            <p className="text-zinc-300 text-sm leading-relaxed">
              {project.fullDescription}
            </p>
          </div>

          {/* Highlights */}
          {project.highlights && project.highlights.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2">
                Key Highlights
              </h3>
              <ul className="space-y-1.5">
                {project.highlights.map((highlight, index) => (
                  <li key={index} className="flex items-start gap-2.5 text-zinc-300 text-sm">
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-violet-400 to-fuchsia-400 mt-2" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Action Buttons */}
          {(project.githubUrl || project.liveUrl) && (
            <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2 rounded-full border border-white/15 text-sm font-medium text-white hover:border-violet-400/50 hover:bg-violet-500/10 transition-all"
                >
                  GitHub Repository
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 text-sm font-medium text-white hover:shadow-[0_0_24px_rgba(168,85,247,0.5)] transition-all"
                >
                  Live Demo
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
