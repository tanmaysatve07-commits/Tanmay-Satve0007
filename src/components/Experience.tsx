/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Briefcase, GraduationCap, Calendar, ChevronDown, ChevronUp, Sparkles, FolderKanban } from 'lucide-react';
import { EXPERIENCE } from '../data';

export default function Experience() {
  const [filterType, setFilterType] = useState<'all' | 'work' | 'education'>('all');
  const [expandedId, setExpandedId] = useState<string | null>('exp1'); // expand first by default

  const filteredItems = filterType === 'all'
    ? EXPERIENCE
    : EXPERIENCE.filter(item => item.type === filterType);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section
      id="experience"
      className="py-24 relative bg-[#050505]"
    >
      {/* Decorative Grid Lines */}
      <div className="absolute inset-0 z-0 pointer-events-none flex justify-between max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="w-px h-full bg-white/[0.03]" />
        <div className="w-px h-full bg-white/[0.03] hidden sm:block" />
        <div className="w-px h-full bg-white/[0.03]" />
      </div>

      <div id="experience-content-container" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div id="experience-heading-container" className="text-left mb-16 select-none border-b border-white/10 pb-8">
          <p id="experience-pre-title" className="font-mono text-xs font-semibold tracking-widest text-zinc-500 uppercase">
            04 / TIMELINE
          </p>
          <h2 id="experience-main-title" className="mt-2 font-display text-4xl sm:text-6xl font-black text-white tracking-tighter uppercase flex flex-wrap items-center gap-x-4">
            <span>EXPERIENCE</span>
            <span className="serif-italic text-3xl sm:text-5xl text-zinc-400 font-normal lowercase">
              & background
            </span>
          </h2>
        </div>

        {/* Filter Navigation controls */}
        <div id="experience-filters-container" className="flex justify-start gap-3 mb-16">
          {[
            { id: 'all', label: 'Show All' },
            { id: 'work', label: 'Work History' },
            { id: 'education', label: 'Education' }
          ].map((tab) => (
            <button
              id={`experience-tab-${tab.id}`}
              key={tab.id}
              onClick={() => setFilterType(tab.id as any)}
              className={`px-4 py-2 rounded-none font-sans text-xs uppercase tracking-wider font-bold transition-all cursor-pointer ${
                filterType === tab.id
                  ? 'bg-white text-black'
                  : 'bg-zinc-950 border border-white/10 text-zinc-400 hover:text-white hover:border-white/30'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Vertical timeline flow */}
        <div id="experience-timeline-flow" className="relative border-l border-white/10 ml-4 sm:ml-8 space-y-8 pb-4">
          {filteredItems.map((item, index) => {
            const isExpanded = expandedId === item.id;
            const isWork = item.type === 'work';

            return (
              <div
                id={`timeline-node-${item.id}`}
                key={item.id}
                className="relative pl-8 sm:pl-12 group"
              >
                {/* Timeline Icon Marker Node */}
                <div
                  id={`node-bullet-${item.id}`}
                  onClick={() => toggleExpand(item.id)}
                  className={`absolute -left-[13px] top-1.5 p-1.5 rounded-none border cursor-pointer transition-all ${
                    isExpanded
                      ? 'bg-white text-black border-white scale-110'
                      : 'bg-[#050505] text-zinc-500 border-white/10 hover:text-white hover:border-white/30'
                  }`}
                  title={isExpanded ? 'Collapse' : 'Expand details'}
                >
                  {isWork ? <Briefcase className="h-3.5 w-3.5" /> : <GraduationCap className="h-3.5 w-3.5" />}
                </div>

                {/* Event Card with Dynamic Accordion */}
                <div
                  id={`node-card-${item.id}`}
                  className={`bg-[#090909] border rounded-none p-6 transition-all ${
                    isExpanded
                      ? 'border-white bg-[#0e0e0e]'
                      : 'border-white/10 hover:border-white/20'
                  }`}
                >
                  {/* Card Header clickable to toggle */}
                  <div
                    id={`node-header-toggle-${item.id}`}
                    onClick={() => toggleExpand(item.id)}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 cursor-pointer select-none"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 bg-black text-white border border-white/10">
                          {item.period}
                        </span>
                        <span className="font-mono text-[9px] text-zinc-500 flex items-center gap-1 uppercase tracking-wider">
                          <Calendar className="h-3 w-3" />
                          {isWork ? 'Professional Experience' : 'Academic Certification'}
                        </span>
                      </div>
                      <h3 className="font-display text-lg sm:text-xl font-bold uppercase tracking-wide text-white mt-2 group-hover:text-zinc-350 transition-colors">
                        {item.role}
                      </h3>
                      <p className="font-sans text-sm font-semibold text-zinc-400 mt-1">
                        {item.company}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 self-end sm:self-center">
                      <button
                        id={`toggle-arrow-${item.id}`}
                        type="button"
                        className="p-1.5 hover:bg-white/5 text-zinc-400 hover:text-white transition-colors"
                      >
                        {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                      </button>
                    </div>
                  </div>

                  {/* Accordion expanding section */}
                  <div
                    id={`accordion-block-${item.id}`}
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      isExpanded ? 'max-h-[800px] opacity-100 mt-6 pt-6 border-t border-white/10' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p className="font-sans text-sm text-zinc-400 leading-relaxed italic">
                      {item.description}
                    </p>

                    {/* Bullet achievement list */}
                    <div className="mt-4 space-y-3">
                      <h4 className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest flex items-center gap-1.5">
                        <Sparkles className="h-3 w-3 text-white animate-pulse" />
                        Objectives & Achievements
                      </h4>
                      
                      <ul className="space-y-2.5">
                        {item.bullets.map((bullet, bIndex) => (
                          <li key={bIndex} className="flex gap-2 text-xs sm:text-sm text-zinc-400">
                            <span className="text-white mt-1.5 shrink-0 h-1 w-1 bg-white"></span>
                            <span className="font-sans leading-relaxed">{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Relevant skills badges */}
                    <div className="mt-6 pt-4 border-t border-white/10">
                      <h4 className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest flex items-center gap-1.5 mb-2">
                        <FolderKanban className="h-3 w-3 text-zinc-400" />
                        Core Frameworks & Concepts
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {item.skills.map((skill) => (
                          <span
                            id={`timeline-tag-${item.id}-${skill.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                            key={skill}
                            className="px-2 py-0.5 bg-zinc-950 text-zinc-400 font-mono text-[10px] border border-white/5 uppercase"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
