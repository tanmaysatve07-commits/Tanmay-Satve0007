/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Code, FileJson, Paintbrush, Globe, Server, Database,
  FolderClosed, Cpu, Sparkles, Search, Wrench, GitBranch,
  Container, Cloud, Workflow, BookOpen, Info
} from 'lucide-react';
import { SKILLS } from '../data';
import { Skill } from '../types';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Code, FileJson, Paintbrush, Globe, Server, Database,
  FolderClosed, Cpu, Sparkles, Search, Wrench, GitBranch,
  Container, Cloud, Workflow
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'frontend' | 'backend' | 'ai-ml' | 'tools-cloud'>('all');
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(SKILLS[0]);

  const categories = [
    { id: 'all', label: 'All Technologies' },
    { id: 'frontend', label: 'Frontend UI' },
    { id: 'backend', label: 'Backend & DB' },
    { id: 'ai-ml', label: 'AI & Models' },
    { id: 'tools-cloud', label: 'Tools & DevOps' },
  ];

  const filteredSkills = activeCategory === 'all'
    ? SKILLS
    : SKILLS.filter(s => s.category === activeCategory);

  return (
    <section
      id="skills"
      className="py-24 relative bg-[#050505]"
    >
      {/* Decorative subtle grid line style */}
      <div className="absolute inset-0 z-0 pointer-events-none flex justify-between max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="w-px h-full bg-white/[0.03]" />
        <div className="w-px h-full bg-white/[0.03] hidden sm:block" />
        <div className="w-px h-full bg-white/[0.03]" />
      </div>

      <div id="skills-content-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div id="skills-heading-container" className="text-left mb-16 select-none border-b border-white/10 pb-8">
          <p id="skills-pre-title" className="font-mono text-xs font-semibold tracking-widest text-zinc-500 uppercase">
            02 / CAPABILITIES
          </p>
          <h2 id="skills-main-title" className="mt-2 font-display text-4xl sm:text-6xl font-black text-white tracking-tighter uppercase flex flex-wrap items-center gap-x-4">
            <span>SKILLS</span>
            <span className="serif-italic text-3xl sm:text-5xl text-zinc-400 font-normal lowercase">
              & expertise
            </span>
          </h2>
        </div>

        {/* Filter Navigation Tabs */}
        <div id="skills-tabs-container" className="flex flex-wrap justify-start gap-2 mb-12">
          {categories.map((cat) => (
            <button
              id={`skills-tab-${cat.id}`}
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id as any);
                // Auto select first skill of the new category to keep UI synced
                const matched = cat.id === 'all' ? SKILLS : SKILLS.filter(s => s.category === cat.id);
                if (matched.length > 0) setSelectedSkill(matched[0]);
              }}
              className={`px-4 py-2 rounded-none font-sans text-xs uppercase tracking-wider font-bold transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-white text-black'
                  : 'bg-zinc-950 border border-white/10 text-zinc-400 hover:text-white hover:border-white/30'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills Split Showcase Block */}
        <div id="skills-showcase-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Block: Grid of skills */}
          <div id="skills-cards-list-wrapper" className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredSkills.map((skill) => {
              const IconComponent = iconMap[skill.iconName] || Code;
              const isSelected = selectedSkill?.name === skill.name;

              return (
                <div
                  id={`skill-card-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                  key={skill.name}
                  onClick={() => setSelectedSkill(skill)}
                  className={`p-5 rounded-none border transition-all cursor-pointer select-none flex items-center gap-4 ${
                    isSelected
                      ? 'bg-zinc-900 border-white'
                      : 'bg-[#090909] border-white/10 hover:border-white/30'
                  }`}
                >
                  <div className={`p-3 rounded-none ${isSelected ? 'bg-white text-black' : 'bg-zinc-950 text-zinc-400'}`}>
                    <IconComponent className="h-5 w-5" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center mb-1">
                      <p className="font-sans text-sm font-bold text-white uppercase tracking-wider truncate">{skill.name}</p>
                      <span className="font-mono text-xs text-zinc-400">{skill.level}%</span>
                    </div>
                    {/* Progress Bar */}
                    <div className="h-1 w-full bg-zinc-950 rounded-none overflow-hidden">
                      <div
                        className={`h-full rounded-none ${isSelected ? 'bg-white' : 'bg-zinc-600'}`}
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Block: Dynamic detail reader */}
          <div id="skills-detail-reader-wrapper" className="lg:col-span-5">
            {selectedSkill ? (
              <div
                id="skill-detail-panel"
                className="bg-[#090909] border border-white/10 p-8 rounded-none sticky top-28"
              >
                <div id="detail-header" className="flex items-start justify-between">
                  <div id="detail-title-block" className="flex items-center gap-4">
                    <div className="p-4 bg-white/5 text-white rounded-none border border-white/10">
                      {React.createElement(iconMap[selectedSkill.iconName] || Code, { className: 'h-8 w-8' })}
                    </div>
                    <div>
                      <h4 id="detail-skill-name" className="font-display text-xl font-bold uppercase tracking-wider text-white">{selectedSkill.name}</h4>
                      <p id="detail-skill-cat" className="font-mono text-[10px] text-zinc-400 uppercase tracking-widest mt-0.5">
                        {selectedSkill.category === 'frontend' ? 'Frontend Library' :
                         selectedSkill.category === 'backend' ? 'Backend & Query Engine' :
                         selectedSkill.category === 'ai-ml' ? 'GenAI Integration' :
                         'System Tool & Hosting'}
                      </p>
                    </div>
                  </div>
                  
                  <div id="detail-level-badge" className="text-right">
                    <span className="font-mono text-2xl font-bold text-white">{selectedSkill.level}%</span>
                    <p className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest mt-0.5">Competency</p>
                  </div>
                </div>

                <div id="detail-body-container" className="mt-8 space-y-6">
                  {/* Skill breakdown bar */}
                  <div id="detail-slider-wrapper" className="space-y-2">
                    <div className="flex justify-between text-[10px] text-zinc-500 font-mono uppercase tracking-widest">
                      <span>Fundamental</span>
                      <span>Advanced</span>
                      <span>Production</span>
                    </div>
                    <div className="h-1.5 w-full bg-zinc-950 rounded-none overflow-hidden">
                      <div
                        className="h-full bg-white"
                        style={{ width: `${selectedSkill.level}%` }}
                      />
                    </div>
                  </div>

                  {/* Summary narration */}
                  <div id="detail-narrative" className="bg-[#050505] p-5 border border-white/10 rounded-none space-y-4">
                    <h5 className="font-sans text-xs font-bold uppercase tracking-widest text-white flex items-center gap-2">
                      <Info className="h-4 w-4 text-zinc-400" />
                      Practical Experience
                    </h5>
                    <p id="detail-skill-desc" className="font-sans text-sm text-zinc-400 leading-relaxed">
                      {selectedSkill.description}
                    </p>
                  </div>

                  {/* Core competencies listing */}
                  <div id="detail-checklist" className="space-y-3">
                    <p className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest">Key Practices</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-zinc-400 font-sans">
                      <div className="flex items-center gap-2">
                        <div className="h-1 w-2 bg-white shrink-0" />
                        <span>Semantic compliance</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="h-1 w-2 bg-white shrink-0" />
                        <span>Highly modular logic</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="h-1 w-2 bg-white shrink-0" />
                        <span>Test-driven deployment</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="h-1 w-2 bg-white shrink-0" />
                        <span>Benchmarked payloads</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div id="no-skill-fallback" className="bg-[#090909] border border-dashed border-white/10 p-8 rounded-none flex flex-col items-center justify-center text-center h-64">
                <BookOpen className="h-8 w-8 text-zinc-500 mb-2 animate-pulse" />
                <p className="font-sans text-sm text-zinc-400">Select a skill from the matrix to view competency breakdowns and experience notes.</p>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
