/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ExternalLink, Github, X, Eye, Sparkles, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS } from '../data';
import { Project } from '../types';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'fullstack' | 'frontend' | 'ai-ml'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'fullstack', label: 'Full Stack' },
    { id: 'frontend', label: 'Frontend UI' },
    { id: 'ai-ml', label: 'AI & Models' },
  ];

  const filteredProjects = activeCategory === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="py-24 relative bg-[#050505]"
    >
      {/* Decorative Grid Lines */}
      <div className="absolute inset-0 z-0 pointer-events-none flex justify-between max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="w-px h-full bg-white/[0.03]" />
        <div className="w-px h-full bg-white/[0.03] hidden sm:block" />
        <div className="w-px h-full bg-white/[0.03]" />
      </div>

      <div id="projects-content-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div id="projects-heading-container" className="text-left mb-16 select-none border-b border-white/10 pb-8">
          <p id="projects-pre-title" className="font-mono text-xs font-semibold tracking-widest text-zinc-500 uppercase">
            03 / SELECTED WORK
          </p>
          <h2 id="projects-main-title" className="mt-2 font-display text-4xl sm:text-6xl font-black text-white tracking-tighter uppercase flex flex-wrap items-center gap-x-4">
            <span>PROJECTS</span>
            <span className="serif-italic text-3xl sm:text-5xl text-zinc-400 font-normal lowercase">
              & products
            </span>
          </h2>
        </div>

        {/* Filter Navigation Tabs */}
        <div id="projects-tabs-container" className="flex flex-wrap justify-start gap-2 mb-12">
          {categories.map((cat) => (
            <button
              id={`projects-filter-${cat.id}`}
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`px-4 py-2 rounded-none font-sans text-xs uppercase tracking-wider font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeCategory === cat.id
                  ? 'bg-white text-black'
                  : 'bg-zinc-950 border border-white/10 text-zinc-400 hover:text-white hover:border-white/30'
              }`}
            >
              {cat.id !== 'all' && <Filter className="h-3 w-3" />}
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid with Staggered Motion */}
        <motion.div
          id="projects-grid-list"
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                id={`project-card-${project.id}`}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={project.id}
                className="bg-[#090909] border border-white/10 rounded-none overflow-hidden hover:border-white/30 group flex flex-col justify-between"
              >
                {/* Thumbnail Header */}
                <div id={`thumbnail-wrapper-${project.id}`} className="relative h-48 sm:h-56 overflow-hidden bg-black">
                  <img
                    id={`thumbnail-image-${project.id}`}
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:scale-105 transition-transform duration-500 opacity-90"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Category overlay label */}
                  <span
                    id={`project-badge-${project.id}`}
                    className="absolute top-4 left-4 px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-widest bg-black text-zinc-350 border border-white/10"
                  >
                    {project.category === 'ai-ml' ? 'AI / LLM' :
                     project.category === 'fullstack' ? 'Full Stack' :
                     project.category === 'frontend' ? 'Interactive UI' :
                     'Custom'}
                  </span>

                  {/* Dark hover mask showing eye icon */}
                  <div
                    id={`thumbnail-mask-${project.id}`}
                    onClick={() => setSelectedProject(project)}
                    className="absolute inset-0 bg-black/75 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 cursor-pointer duration-300"
                  >
                    <button
                      id={`thumbnail-peek-btn-${project.id}`}
                      className="p-3 bg-white text-black hover:bg-zinc-200 transition-all rounded-none font-bold uppercase text-xs tracking-wider"
                      title="View Details"
                    >
                      Explore Project
                    </button>
                  </div>
                </div>

                {/* Body Content */}
                <div id={`project-body-${project.id}`} className="p-6 flex-1 flex flex-col justify-between bg-[#090909]">
                  <div className="space-y-3">
                    <h3 id={`project-title-${project.id}`} className="font-display text-lg font-bold text-white uppercase tracking-wider group-hover:text-zinc-350 transition-colors">
                      {project.title}
                    </h3>
                    <p id={`project-desc-${project.id}`} className="font-sans text-xs sm:text-sm text-zinc-400 leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech stack badge list */}
                  <div id={`project-stack-${project.id}`} className="mt-6">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          id={`tag-badge-${project.id}-${tag.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                          key={tag}
                          className="px-2 py-0.5 bg-zinc-950 text-zinc-400 border border-white/5 font-mono text-[10px] uppercase"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Bottom controls row */}
                    <div id={`project-controls-${project.id}`} className="flex items-center justify-between border-t border-white/10 mt-6 pt-4">
                      <button
                        id={`project-details-trigger-${project.id}`}
                        onClick={() => setSelectedProject(project)}
                        className="text-xs font-sans font-bold uppercase tracking-wider text-zinc-350 hover:text-white flex items-center gap-1 cursor-pointer"
                      >
                        Specifications
                      </button>

                      <div id={`project-links-row-${project.id}`} className="flex items-center space-x-3 text-zinc-400">
                        {project.githubUrl && (
                          <a
                            id={`project-link-github-${project.id}`}
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-white transition-colors"
                            title="Source Code"
                          >
                            <Github className="h-4.5 w-4.5" />
                          </a>
                        )}
                        {project.demoUrl && (
                          <a
                            id={`project-link-demo-${project.id}`}
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-white transition-colors"
                            title="Live Preview"
                          >
                            <ExternalLink className="h-4.5 w-4.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Project Detailed Specifications Modal (Dialog overlay) */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              id="project-modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
            >
              <motion.div
                id="project-modal-card"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-[#090909] border border-white/15 max-w-3xl w-full rounded-none overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
              >
                {/* Modal Thumbnail Banner */}
                <div id="modal-banner-wrapper" className="relative h-48 sm:h-64 shrink-0 bg-black">
                  <img
                    id="modal-banner-image"
                    src={selectedProject.imageUrl}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover opacity-60 grayscale"
                    referrerPolicy="no-referrer"
                  />
                  {/* Close button inside banner */}
                  <button
                    id="modal-close-button"
                    onClick={() => setSelectedProject(null)}
                    type="button"
                    className="absolute top-4 right-4 p-2 bg-black hover:bg-zinc-900 text-white border border-white/10 shadow-md cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>

                  <div id="modal-banner-info" className="absolute bottom-4 left-4 right-4 text-left">
                    <span id="modal-banner-badge" className="px-2 py-0.5 text-[9px] font-mono font-bold uppercase tracking-widest bg-white text-black">
                      {selectedProject.category.toUpperCase()}
                    </span>
                    <h3 id="modal-banner-title" className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-1.5 uppercase tracking-wide">
                      {selectedProject.title}
                    </h3>
                  </div>
                </div>

                {/* Modal Scrollable Specifications Body */}
                <div id="modal-scrollable-body" className="p-6 sm:p-8 space-y-6 overflow-y-auto no-scrollbar">
                  
                  {/* Paragraph Narration */}
                  <div id="modal-narrative-section" className="space-y-2">
                    <h4 className="font-display text-sm font-bold uppercase tracking-wide text-white">Overview</h4>
                    <p id="modal-long-desc" className="font-sans text-xs sm:text-sm text-zinc-400 leading-relaxed">
                      {selectedProject.longDescription}
                    </p>
                  </div>

                  {/* Highlights checklist */}
                  <div id="modal-highlights-section" className="space-y-3">
                    <h4 className="font-display text-sm font-bold uppercase tracking-wide text-white">Key Engineering Accomplishments</h4>
                    <div id="modal-highlights-list" className="space-y-2">
                      {selectedProject.highlights.map((bullet, index) => (
                        <div id={`modal-bullet-${index}`} key={index} className="flex gap-3 text-xs sm:text-sm text-zinc-400">
                          <span className="p-1 h-fit bg-white/5 border border-white/10 text-white shrink-0 mt-0.5">
                            <Sparkles className="h-3 w-3" />
                          </span>
                          <span className="font-sans leading-relaxed">{bullet}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech stack metrics */}
                  <div id="modal-tech-section" className="space-y-2">
                    <h4 className="font-display text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Technologies Employed</h4>
                    <div id="modal-tech-list" className="flex flex-wrap gap-2">
                      {selectedProject.tags.map((tag) => (
                        <span
                          id={`modal-tech-badge-${tag.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                          key={tag}
                          className="px-3 py-1 bg-zinc-950 border border-white/10 text-zinc-300 rounded-none font-mono text-xs uppercase"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Modal Footer Controls */}
                <div id="modal-footer-controls" className="p-4 bg-[#050505] border-t border-white/10 flex flex-wrap gap-3 items-center justify-between shrink-0">
                  <span id="modal-footer-caption" className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest">
                    SYSTEM SPECIFICATIONS
                  </span>
                  
                  <div id="modal-footer-buttons" className="flex items-center space-x-2">
                    {selectedProject.githubUrl && (
                      <a
                        id="modal-btn-github"
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-white font-sans text-xs uppercase tracking-wider font-bold border border-white/10 transition-colors"
                      >
                        <Github className="h-4 w-4" />
                        Source
                      </a>
                    )}
                    {selectedProject.demoUrl && (
                      <a
                        id="modal-btn-demo"
                        href={selectedProject.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-white text-black hover:bg-zinc-200 font-sans text-xs uppercase tracking-wider font-bold transition-colors"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Live
                      </a>
                    )}
                  </div>
                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
