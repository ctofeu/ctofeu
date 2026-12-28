import rawProjects from '../data/projects.json';

export type ProjectVisibility =
  | 'open-source'
  | 'proprietary'
  | 'archived'
  | 'private-repo';

export type ProjectLang = 'de' | 'en';

export interface Project {
  id: string;
  slug: string;
  title: string;
  summary: { de: string; en: string };
  visibility: ProjectVisibility;
  tags: string[];
  links: { repo?: string; demo?: string; docs?: string };
  screenshots?: string[];
  languages?: ProjectLang[];
  lastReviewed?: string;
}

export const VISIBILITY_LABELS: Record<ProjectVisibility, { de: string; en: string }> = {
  'open-source': { de: 'Open Source', en: 'Open Source' },
  proprietary: { de: 'Proprietär', en: 'Proprietary' },
  archived: { de: 'Archiviert', en: 'Archived' },
  'private-repo': { de: 'Privat', en: 'Private' },
};

export const projects = rawProjects as Project[];

export function projectLanguages(project: Project): ProjectLang[] {
  if (project.languages?.length) return [...new Set(project.languages)];
  const langs: ProjectLang[] = [];
  if (project.summary.de.trim()) langs.push('de');
  if (project.summary.en.trim()) langs.push('en');
  return langs;
}
