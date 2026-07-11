/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ScreenTab =
  | 'home'
  | 'about'
  | 'education'
  | 'skills'
  | 'projects'
  | 'honors'
  | 'resume'
  | 'contact';

export interface Project {
  id: string;
  title: string;
  category: string;
  tags: string[];
  description: string;
  details: string;
  image: string;
  outcome?: string;
  complianceRate?: string;
}

export interface Milestone {
  year: string;
  title: string;
  institution: string;
  description: string;
  badge?: string;
}

export interface SkillItem {
  name: string;
  level: number; // 0-100
  label: string; // e.g., 'Expert', 'Advanced', 'Proficient'
  description?: string;
}
