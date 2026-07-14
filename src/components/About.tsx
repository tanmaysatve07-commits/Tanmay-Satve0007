/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Layers, Brain, Zap, LayoutGrid, MapPin, Mail, Award, CheckCircle } from 'lucide-react';
import { PROFILE } from '../data';

export default function About() {
  const coreSpecialties = [
    {
      id: 'spec-fullstack',
      icon: <Layers className="h-6 w-6 text-blue-400" />,
      title: 'Full Stack Systems',
      description: 'Engineering robust Node.js microservices paired with clean SQL queries and highly efficient database architectures.',
      bullets: ['Express & Fastify API routes', 'PostgreSQL indexing & migrations', 'Secure stateless authentication']
    },
    {
      id: 'spec-ai',
      icon: <Brain className="h-6 w-6 text-purple-400" />,
      title: 'GenAI Capabilities',
      description: 'Configuring custom Gemini prompt pipelines, implementing structured JSON outputs, and building real-time RAG applications.',
      bullets: ['Advanced prompt chain engineering', 'Structured SDK JSON schema parsing', 'Function calling & agent workflows']
    },
    {
      id: 'spec-performance',
      icon: <Zap className="h-6 w-6 text-cyan-400" />,
      title: 'High Performance',
      description: 'Tuning bundler configurations, reducing main-thread load, and building fluid animations for high-frequency interactive elements.',
      bullets: ['Sub-second cold-start bundles', 'Lazy loading & asset optimization', 'Tailwind utility architectures']
    },
    {
      id: 'spec-design',
      icon: <LayoutGrid className="h-6 w-6 text-emerald-400" />,
      title: 'Responsive Design',
      description: 'Designing highly accessible layouts, robust responsive interfaces, and interactive dashboards fitting any viewport.',
      bullets: ['Desktop-first crisp resolution', 'Mobile touch targets & safety rules', 'Unified design typography themes']
    }
  ];

  return (
    <section
      id="about"
      className="py-24 relative bg-[#050505]"
    >
      {/* Decorative Orbs reduced to subtle grid line style */}
      <div className="absolute inset-0 z-0 pointer-events-none flex justify-between max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="w-px h-full bg-white/[0.03]" />
        <div className="w-px h-full bg-white/[0.03] hidden sm:block" />
        <div className="w-px h-full bg-white/[0.03]" />
      </div>

      <div id="about-content-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading with Bold Typography */}
        <div id="about-heading-container" className="text-left mb-16 select-none border-b border-white/10 pb-8">
          <p id="about-pre-title" className="font-mono text-xs font-semibold tracking-widest text-zinc-500 uppercase">
            01 / WHO I AM
          </p>
          <h2 id="about-main-title" className="mt-2 font-display text-4xl sm:text-6xl font-black text-white tracking-tighter uppercase flex flex-wrap items-center gap-x-4">
            <span>ABOUT</span>
            <span className="serif-italic text-3xl sm:text-5xl text-zinc-400 font-normal lowercase">
              tanmay satve
            </span>
          </h2>
        </div>

        {/* Story Grid */}
        <div id="about-story-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          
          {/* Biography Block */}
          <div id="about-bio-block" className="lg:col-span-7 space-y-6">
            <h3 id="about-bio-greeting" className="font-display text-2xl font-bold text-white uppercase tracking-tight">
              Designing interfaces that are intelligent, modular, and extremely fast.
            </h3>
            
            <p id="about-bio-text-1" className="font-sans text-sm sm:text-base text-zinc-400 leading-relaxed">
              {PROFILE.bio}
            </p>

            <p id="about-bio-text-2" className="font-sans text-sm sm:text-base text-zinc-400 leading-relaxed">
              My philosophy centers around **Architectural Honesty** and building code that lasts. I believe that professional software is not defined by bloated complexity, but by crisp execution, semantic markup, and reliable, type-safe structures. I strive to integrate generative intelligence in a way that provides genuine, friction-free value to users.
            </p>

            {/* Quick Metadata Info */}
            <div id="about-metadata-grid" className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div id="meta-location" className="flex items-center gap-3 text-zinc-300 border border-white/5 p-4 bg-white/[0.02]">
                <span className="p-2 bg-white/[0.04] rounded text-white">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">Location</p>
                  <p className="font-sans text-sm font-semibold">{PROFILE.location}</p>
                </div>
              </div>

              <div id="meta-email" className="flex items-center gap-3 text-zinc-300 border border-white/5 p-4 bg-white/[0.02]">
                <span className="p-2 bg-white/[0.04] rounded text-white">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">Email Address</p>
                  <a href={`mailto:${PROFILE.email}`} className="font-sans text-sm font-semibold hover:text-white transition-colors">
                    {PROFILE.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Core Values Badge Card */}
          <div id="about-value-card-block" className="lg:col-span-5 bg-[#0a0a0a] border border-white/10 p-8 rounded-none">
            <h4 id="value-card-title" className="font-display text-lg font-bold text-white mb-6 flex items-center gap-2 uppercase tracking-wide">
              <Award className="h-5 w-5 text-white" />
              Core Engineering Beliefs
            </h4>
            
            <div id="value-bullets-list" className="space-y-4">
              {[
                { title: 'Type Safety First', desc: 'Strict compiler rules eliminate runtime errors during the build phase.' },
                { title: 'Zero Asset Bloat', desc: 'Only import what is actually required, keeping payloads as thin as possible.' },
                { title: 'Inclusive Design', desc: 'Keyboard-navigable layouts, crisp text contrast, and aria compliant tags.' },
                { title: 'Local-First Thinking', desc: 'Using reactive states and local caches to make application interaction instant.' }
              ].map((belief, idx) => (
                <div id={`belief-item-${idx}`} key={idx} className="flex gap-3">
                  <CheckCircle className="h-5 w-5 text-zinc-400 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-sans text-sm font-bold text-white uppercase tracking-wider">{belief.title}</h5>
                    <p className="font-sans text-xs text-zinc-400 mt-1">{belief.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Core Specialties Cards Grid */}
        <div id="about-specialties-container" className="space-y-8">
          <h4 id="specialties-heading" className="font-display text-xl font-bold uppercase tracking-wider text-white text-left">
            What I Focus On
          </h4>
          
          <div id="specialties-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreSpecialties.map((spec) => (
              <div
                id={spec.id}
                key={spec.id}
                className="bg-[#090909] border border-white/10 p-6 rounded-none flex flex-col justify-between hover:border-white/30 transition-all group duration-300"
              >
                <div className="space-y-4">
                  <div className="p-3 bg-white/[0.04] w-fit rounded group-hover:bg-white/10 transition-colors text-white">
                    {spec.icon}
                  </div>
                  <h5 className="font-display text-base font-bold uppercase tracking-wider text-white">{spec.title}</h5>
                  <p className="font-sans text-xs text-zinc-400 leading-relaxed">
                    {spec.description}
                  </p>
                </div>
                
                <div className="border-t border-white/10 mt-6 pt-4 space-y-2">
                  {spec.bullets.map((b, bIdx) => (
                    <div key={bIdx} className="flex items-center gap-2 text-zinc-350">
                      <div className="h-1 w-1.5 bg-white shrink-0" />
                      <span className="font-sans text-xs text-zinc-400">{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
