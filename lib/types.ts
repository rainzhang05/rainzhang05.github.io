import type { TechName } from '@/lib/tech';

export interface DetailGroup {
  /** Subhead above the group, e.g. "Work". */
  label: string;
  items: string[];
}

export interface CompanyMark {
  src: string;
  width: number;
  height: number;
  /**
   * Optical adjustment against the shared cap height, when matching the ink
   * exactly does not make two marks weigh the same. 1 leaves it alone.
   */
  scale?: number;
}

export interface Experience {
  id: string;
  dates: string;
  role: string;
  /** Still held: the structured data names it as the present job. */
  current?: boolean;
  /** Accessible name for the company mark. */
  org: string;
  /** Organisation, department and place, joined with middle dots. */
  orgLine: string;
  mark?: CompanyMark;
  summary: string;
  groups: DetailGroup[];
  tech: TechName[];
  /** Project ids opened by the "Related work" links. */
  related: string[];
}

export interface ProjectSection {
  label: string;
  text: string;
}

/**
 * A project screenshot. No dimensions: it is drawn with `fill` on a sheet of a
 * fixed ratio (see ProjectTile), so nothing ever read them — and the figures
 * that were here matched none of the files.
 */
export interface ProjectImage {
  src: string;
  alt: string;
  /**
   * How much larger than the others to draw it. A sheet shows a whole window at
   * a quarter of its size, and a product that is all small type is a grey field
   * there; closer in, less of it shows and it can be read. Pick a number that
   * puts the sheet's edges between two things and through neither.
   */
  scale?: number;
}

/** One step of a drawn project: what the part is, and a word on what it does. */
export interface DiagramStep {
  part: string;
  note: string;
}

export interface Project {
  id: string;
  dates: string;
  title: string;
  /** Still being worked on: the row carries a badge beside its title. */
  maintained?: boolean;
  summary: string;
  /** One to three marks shown while the row is collapsed. */
  primary: TechName[];
  sections: ProjectSection[];
  image?: ProjectImage;
  /** In place of a screenshot, where there is nothing to photograph. The last step is the project. */
  diagram?: DiagramStep[];
  stack: TechName[];
  status: string;
  /** Live site and repository, beside the row's toggle. */
  links: { label: string; href: string }[];
}

export interface SkillGroup {
  label: string;
  items: TechName[];
}

export interface Education {
  dates: string;
  school: string;
  /** School mark, under the dates, as an experience row carries one. */
  mark?: CompanyMark;
  meta: string;
  detail: string;
}

export interface NavLink {
  id: string;
  label: string;
  href: string;
  external?: boolean;
}

export interface Copy {
  locale: string;
  meta: {
    title: string;
    description: string;
    /** Alt text for the share card in public/og.png. */
    ogAlt: string;
  };
  nav: NavLink[];
  intro: {
    eyebrow: string;
    heading: string;
    body: string;
    resume: string;
    copyEmail: string;
    github: string;
    linkedin: string;
  };
  sections: {
    intro: string;
    experience: string;
    work: string;
    background: string;
    contact: string;
  };
  labels: {
    technologies: string;
    relatedWork: string;
    stack: string;
    status: string;
    maintained: string;
    expand: string;
    collapse: string;
    skipToContent: string;
    /** Accessible name for the section dock. Must not collide with "Primary". */
    sectionNav: string;
    /**
     * The theme switch in the header: the group's accessible name and one per
     * option. None may contain "menu" — the header's own button is found by
     * that name.
     */
    theme: { group: string; system: string; light: string; dark: string };
    /**
     * Names for the landmarks and controls that have no visible words of their
     * own. `footer` names the footer's link list and `language` the EN / 日本語
     * switch; they are in the page's language like everything else a screen
     * reader says, so /ja is not read out in English.
     */
    navigation: {
      primary: string;
      menu: string;
      closeMenu: string;
      footer: string;
      language: string;
    };
  };
  experiences: Experience[];
  projects: Project[];
  education: Education;
  skills: SkillGroup[];
  contact: {
    lead: string;
    copy: string;
    copied: string;
    /** The four ways to get in touch, one row each. */
    channels: { email: string; linkedin: string; github: string; form: string };
    form: {
      name: string;
      email: string;
      message: string;
      submit: string;
      sending: string;
      sentTitle: string;
      sentBody: string;
      another: string;
      required: string;
      invalidEmail: string;
      failed: string;
    };
  };
  footer: {
    tagline: string;
    navigate: string;
    elsewhere: string;
    backToTop: string;
    credit: string;
    links: NavLink[];
  };
}

/**
 * The resume page. A verbatim transcription of the PDF for that language —
 * two independently written documents, not a translation of one another and
 * not derived from the portfolio's own experiences, projects or skills, which
 * say different things. Nothing here is reworded, added or left out; if the
 * PDF changes, this changes with it.
 */

/** One segment of a middle-dot separated line. `href` makes it a link. */
export interface ResumePart {
  text: string;
  href?: string;
}

/** A role or a project: title, a meta line, a date range, and its bullets. */
export interface ResumeEntry {
  id: string;
  title: string;
  /** The organisation line, or a project's stack and links. */
  meta: ResumePart[];
  dates: string;
  bullets: string[];
}

/** One labelled group in the skills column, its items left as written. */
export interface ResumeGroup {
  id: string;
  label: string;
  items: string;
}

/** The education block, in the three weights the document sets it in. */
export interface ResumeEducation {
  school: string;
  /** The degree and the place, under the school name. */
  lines: string[];
  /** The quieter tail: dates, standing, honours. */
  notes: string[];
}

export interface ResumeCopy {
  locale: string;
  meta: {
    title: string;
    description: string;
  };
  /** The line under the name. */
  tagline: string;
  /** The masthead's right-hand block, one array per line. */
  contact: ResumePart[][];
  /** The one string here the PDF does not contain. */
  download: string;
  headings: {
    experience: string;
    projects: string;
    skills: string;
    education: string;
  };
  experience: ResumeEntry[];
  projects: ResumeEntry[];
  skills: ResumeGroup[];
  education: ResumeEducation;
}
