export type ProjectVisibility =
  | 'open-source'
  | 'proprietary'
  | 'archived'
  | 'private-repo';

export type ProjectLang = 'de' | 'en';

export interface ProjectSummary {
  de: string;
  en: string;
}

export interface ProjectLinks {
  repo?: string;
  demo?: string;
  docs?: string;
}

export interface ProjectEntry {
  id: string;
  slug: string;
  title: string;
  summary: ProjectSummary;
  visibility: ProjectVisibility;
  tags: string[];
  links: ProjectLinks;
  screenshots?: string[];
  lastReviewed?: string;
  languages?: ProjectLang[];
  featured?: boolean;
}

export const ALL_VISIBILITIES: readonly ProjectVisibility[] = [
  'open-source',
  'proprietary',
  'archived',
  'private-repo',
] as const;

const VISIBILITY_SET = new Set<string>(ALL_VISIBILITIES);
const LANG_SET = new Set<string>(['de', 'en']);
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function asNonEmptyString(value: unknown, field: string, index: number): string {
  if (typeof value !== 'string' || !value.trim()) {
    throw new Error(`projects.json[${index}].${field} must be a non-empty string`);
  }
  return value.trim();
}

function asOptionalString(value: unknown, field: string, index: number): string | undefined {
  if (value === undefined || value === null || value === '') {
    return undefined;
  }
  if (typeof value !== 'string') {
    throw new Error(`projects.json[${index}].${field} must be a string`);
  }
  return value.trim() || undefined;
}

export function getProjectLanguages(project: ProjectEntry): ProjectLang[] {
  if (project.languages && project.languages.length > 0) {
    return [...new Set(project.languages)];
  }
  const langs: ProjectLang[] = [];
  if (project.summary.de.trim()) langs.push('de');
  if (project.summary.en.trim()) langs.push('en');
  return langs;
}

export function loadProjects(raw: unknown): ProjectEntry[] {
  if (!Array.isArray(raw)) {
    throw new Error('src/data/projects.json must contain a JSON array');
  }

  return raw.map((item, index) => {
    if (!isPlainObject(item)) {
      throw new Error(`projects.json[${index}] must be an object`);
    }

    const id = asNonEmptyString(item.id, 'id', index);
    const slug = asNonEmptyString(item.slug, 'slug', index);
    const title = asNonEmptyString(item.title, 'title', index);

    if (!isPlainObject(item.summary)) {
      throw new Error(`projects.json[${index}].summary must be an object with de and en strings`);
    }
    const summary: ProjectSummary = {
      de: asNonEmptyString(item.summary.de, 'summary.de', index),
      en: asNonEmptyString(item.summary.en, 'summary.en', index),
    };

    const visibilityRaw = asNonEmptyString(item.visibility, 'visibility', index);
    if (!VISIBILITY_SET.has(visibilityRaw)) {
      throw new Error(
        `projects.json[${index}].visibility must be one of: ${ALL_VISIBILITIES.join(', ')}`,
      );
    }
    const visibility = visibilityRaw as ProjectVisibility;

    if (!Array.isArray(item.tags) || !item.tags.every((t) => typeof t === 'string')) {
      throw new Error(`projects.json[${index}].tags must be a string array`);
    }
    const tags = item.tags.map((t) => t.trim()).filter(Boolean);

    const linksObj = item.links === undefined ? {} : item.links;
    if (!isPlainObject(linksObj)) {
      throw new Error(`projects.json[${index}].links must be an object`);
    }
    const links: ProjectLinks = {
      repo: asOptionalString(linksObj.repo, 'links.repo', index),
      demo: asOptionalString(linksObj.demo, 'links.demo', index),
      docs: asOptionalString(linksObj.docs, 'links.docs', index),
    };

    let screenshots: string[] | undefined;
    if (item.screenshots !== undefined) {
      if (!Array.isArray(item.screenshots) || !item.screenshots.every((s) => typeof s === 'string')) {
        throw new Error(`projects.json[${index}].screenshots must be a string array`);
      }
      screenshots = item.screenshots.map((s) => s.trim()).filter(Boolean);
    }

    const lastReviewed = asOptionalString(item.lastReviewed, 'lastReviewed', index);
    if (lastReviewed && !ISO_DATE_RE.test(lastReviewed)) {
      throw new Error(`projects.json[${index}].lastReviewed must use YYYY-MM-DD format`);
    }

    let languages: ProjectLang[] | undefined;
    if (item.languages !== undefined) {
      if (
        !Array.isArray(item.languages) ||
        !item.languages.every((l) => typeof l === 'string' && LANG_SET.has(l))
      ) {
        throw new Error(`projects.json[${index}].languages must only contain "de" and/or "en"`);
      }
      languages = item.languages as ProjectLang[];
    }

    const featured = item.featured === true;

    return {
      id,
      slug,
      title,
      summary,
      visibility,
      tags,
      links,
      screenshots,
      lastReviewed,
      languages,
      featured,
    };
  });
}
