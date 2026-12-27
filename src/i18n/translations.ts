import type { ProjectVisibility } from '../types/project';

export interface BilingualText {
  de: string;
  en: string;
}

export const navText = {
  home: { de: 'Startseite', en: 'Home' },
  portfolio: { de: 'Portfolio', en: 'Portfolio' },
  impressum: { de: 'Impressum', en: 'Imprint' },
  skipToContent: { de: 'Zum Inhalt springen', en: 'Skip to content' },
  mainNavLabel: { de: 'Hauptnavigation', en: 'Main navigation' },
  langSwitchLabel: { de: 'Sprache wechseln', en: 'Switch language' },
  themeSwitchLabel: { de: 'Farbschema wechseln', en: 'Toggle color theme' },
  themeLight: { de: 'Hell', en: 'Light' },
  themeDark: { de: 'Dunkel', en: 'Dark' },
} as const;

export const visibilityLabels: Record<ProjectVisibility, BilingualText> = {
  'open-source': { de: 'Open Source', en: 'Open Source' },
  proprietary: { de: 'Proprietär', en: 'Proprietary' },
  archived: { de: 'Archiviert', en: 'Archived' },
  'private-repo': { de: 'Privates Repo', en: 'Private Repo' },
};

export const portfolioText = {
  eyebrow: { de: 'Projektübersicht', en: 'Project Index' },
  title: { de: 'Portfolio', en: 'Portfolio' },
  intro: {
    de: 'Ausgewählte Open-Source-, interne und abgeschlossene Arbeiten von ctof.eu — filterbar nach Sichtbarkeit, Sprache und Tags.',
    en: 'Selected open-source, internal, and archived work from ctof.eu — filterable by visibility, language, and tags.',
  },
  compactIntro: {
    de: 'ctof.eu · KI-gestützte Entwicklung, Web & IT in Wien. Statische Übersicht ohne Cookies oder Tracking.',
    en: 'ctof.eu · AI-assisted development, web & IT in Vienna. Static index with no cookies or tracking.',
  },
  filterVisibility: { de: 'Sichtbarkeit', en: 'Visibility' },
  filterLanguage: { de: 'Sprache', en: 'Language' },
  filterTags: { de: 'Tags', en: 'Tags' },
  all: { de: 'Alle', en: 'All' },
  reset: { de: 'Filter zurücksetzen', en: 'Reset filters' },
  emptyTitle: {
    de: 'Keine passenden Einträge gefunden',
    en: 'No matching entries found',
  },
  emptyHint: {
    de: 'Passe Sichtbarkeit, Sprache oder Tags an oder setze alle Filter zurück.',
    en: 'Adjust visibility, language, or tags, or reset all filters.',
  },
  linkRepo: { de: 'Repository', en: 'Repository' },
  linkDemo: { de: 'Demo', en: 'Demo' },
  linkDocs: { de: 'Dokumentation', en: 'Docs' },
  lastReviewed: { de: 'Zuletzt geprüft', en: 'Last reviewed' },
  sampleNote: {
    de: 'Hinweis: Die Daten werden manuell in src/data/projects.json gepflegt.',
    en: 'Note: Entries are maintained manually in src/data/projects.json.',
  },
} as const;

export const homeText = {
  eyebrow: { de: 'Wien · IT & Web', en: 'Vienna · IT & Web' },
  headline: {
    de: 'ctof.eu',
    en: 'ctof.eu',
  },
  lead: {
    de: 'KI-gestützte Softwareentwicklung, statische Web-Architekturen und pragmatische IT-Dienstleistungen — klar, wartbar und datensparsam.',
    en: 'AI-assisted software development, static web architectures, and pragmatic IT services — clear, maintainable, and privacy-first.',
  },
  ctaPortfolio: { de: 'Zum Portfolio', en: 'Explore portfolio' },
  ctaContact: { de: 'Kontakt & Impressum', en: 'Contact & Imprint' },
  highlightsTitle: { de: 'Ausgewählte Einträge', en: 'Selected Highlights' },
  highlightsAll: { de: 'Alle Projekte ansehen', en: 'View all projects' },
  contactTitle: { de: 'Kontakt', en: 'Contact' },
  contactBody: {
    de: 'Fragen zu Projekten oder Zusammenarbeit? Kontaktangaben findest du im',
    en: 'Questions about projects or collaboration? Contact details can be found in the',
  },
} as const;

export const footerText = {
  note: {
    de: 'Statische Seite · Keine Cookies · Kein Tracking',
    en: 'Static site · No cookies · No tracking',
  },
  imprintNotice: {
    de: 'Zentrales Impressum für ctof.eu & github.com/ctofeu',
    en: 'Central legal imprint for ctof.eu & github.com/ctofeu',
  },
} as const;

export const impressumText = {
  eyebrow: { de: 'Rechtliche Angaben', en: 'Legal Notice' },
  title: { de: 'Impressum', en: 'Imprint' },
  subtitle: {
    de: 'Zentrales Impressum gemäß österreichischer Rechtsvorschriften (ECG / GewO / UGB) für alle Einträge unter ctof.eu und github.com/ctofeu.',
    en: 'Central legal notice pursuant to Austrian law (ECG / GewO / UGB) for all entries under ctof.eu and github.com/ctofeu.',
  },
  langNote: {
    de: 'Maßgeblich ist die deutsche Fassung.',
    en: 'Note: The German version is legally authoritative.',
  },
  sectionProvider: { de: 'Anbieter & Kontakt', en: 'Provider & Contact' },
  labelName: { de: 'Anbieter', en: 'Provider' },
  labelLocation: { de: 'Standort', en: 'Location' },
  labelEmail: { de: 'E-Mail', en: 'Email' },
  sectionTrade: { de: 'Gewerbe & Kennungen', en: 'Trade & Identifiers' },
  labelAuthority: { de: 'Aufsichtsbehörde', en: 'Supervisory Authority' },
  labelGisa: { de: 'GISA-Zahl', en: 'GISA Number' },
  labelTradeDesc: { de: 'Gewerbe', en: 'Trade Category' },
  labelUid: { de: 'UID-Nummer', en: 'VAT ID (UID)' },
  labelChamber: { de: 'Mitgliedschaft', en: 'Chamber Membership' },
  labelLaw: { de: 'Rechtsvorschriften', en: 'Applicable Law' },
  sectionScope: { de: 'Geltungsbereich & Datenschutz', en: 'Scope & Privacy' },
  scopeBody: {
    de: 'Dieses Impressum gilt zentral für alle im Portfolio gelisteten Projekte und Repositories — unabhängig von Sichtbarkeit oder Lizenz (open-source, proprietary, archived, private-repo).',
    en: 'This imprint applies centrally to all projects and repositories listed in the portfolio — regardless of visibility or license (open-source, proprietary, archived, private-repo).',
  },
  privacyBody: {
    de: 'Diese Website ist rein statisch. Es werden keine Cookies, keine Analytics, kein Tracking und keine Spenden- oder Zahlungsdienste eingesetzt. Sprach- und Theme-Einstellungen werden ausschließlich lokal im Browser (localStorage) gespeichert, sobald du die entsprechende Schaltfläche aktiv nutzt.',
    en: 'This website is purely static. It uses no cookies, no analytics, no tracking, and no donation or payment services. Language and theme preferences are stored exclusively in local browser storage (localStorage) once you actively click the corresponding toggle.',
  },
  backToPortfolio: { de: 'Zurück zum Portfolio', en: 'Back to portfolio' },
} as const;
