'use client';

import { useState } from 'react';
import { softwareProjects, photographyProjects, Project } from '@/data/projects';
import ProjectCard from '@/components/ProjectCard';
import ProjectModal from '@/components/ProjectModal';

type FilterTab = 'all' | 'software' | 'photography';

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeTab, setActiveTab] = useState<FilterTab>('all');

  const showSoftware = activeTab === 'all' || activeTab === 'software';
  const showPhotography = activeTab === 'all' || activeTab === 'photography';

  return (
    <div className="space-y-12">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">
          Selected Work
        </p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
          Projects &amp; Photography
        </h2>
        <p className="text-zinc-400 text-sm sm:text-base">
          Production software systems built with Next.js, Golang, and Laravel—alongside curated portrait and landscape photography.
        </p>

        {/* Filter Tabs */}
        <div className="pt-4 flex justify-center">
          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-white/[0.04] border border-white/[0.08]">
            {(
              [
                { id: 'all', label: 'All Work' },
                { id: 'software', label: `Software (${softwareProjects.length})` },
                { id: 'photography', label: `Photography (${photographyProjects.length})` },
              ] as { id: FilterTab; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-md shadow-violet-500/20'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Software Development Section */}
      {showSoftware && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-violet-400 via-fuchsia-400 to-rose-400 bg-clip-text text-transparent">
              Software Engineering
            </h3>
            <span className="text-xs text-zinc-500">Click any card to explore</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {softwareProjects.map((project) => (
              <ProjectCard
                key={project.id}
                title={project.title}
                description={project.shortDescription}
                technologies={project.technologies || []}
                imageUrl={project.image}
                period={project.period}
                githubUrl={project.githubUrl}
                liveUrl={project.liveUrl}
                onDetailsClick={() => setSelectedProject(project)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Photography Portfolio Section */}
      {showPhotography && (
        <div className="space-y-6 pt-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-violet-400 via-fuchsia-400 to-rose-400 bg-clip-text text-transparent">
              Photography Gallery
            </h3>
            <span className="text-xs text-zinc-500">Portraits &amp; Landscapes</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {photographyProjects.map((project) => (
              <ProjectCard
                key={project.id}
                title={project.title}
                description={project.shortDescription}
                technologies={[]}
                imageUrl={project.image}
                period={project.period}
                isPhotography
                onDetailsClick={() => setSelectedProject(project)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Modal */}
      <ProjectModal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        project={selectedProject}
      />
    </div>
  );
}
