/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: 'fullstack' | 'frontend' | 'ai-ml' | 'other';
  tags: string[];
  imageUrl: string;
  demoUrl?: string;
  githubUrl?: string;
  highlights: string[];
}

export interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'ai-ml' | 'tools-cloud';
  level: number; // 0 to 100
  iconName: string;
  description: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  type: 'work' | 'education';
  description: string;
  bullets: string[];
  skills: string[];
}

export interface ContactQuery {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}
