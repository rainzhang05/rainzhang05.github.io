import type { Copy, ResumeCopy } from '@/lib/types';
import type { Locale } from '@/lib/site';
import { en } from '@/lib/content/en';
import { ja } from '@/lib/content/ja';
import { resumeEn } from '@/lib/content/resume.en';
import { resumeJa } from '@/lib/content/resume.ja';

export const content: Record<Locale, Copy> = { en, ja };
export { en, ja };

/**
 * The resume, kept out of Copy on purpose. PortfolioPage takes the whole copy
 * object as a prop, so anything in Copy is serialised into the home page's
 * payload — and the resume is a separate document only /resume reads.
 */
export const resume: Record<Locale, ResumeCopy> = { en: resumeEn, ja: resumeJa };
export { resumeEn, resumeJa };
