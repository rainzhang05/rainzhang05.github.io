import { CompanyMark } from '@/components/site/CompanyMark';
import { LabelRow } from '@/components/site/LabelRow';
import { SectionHeading } from '@/components/site/SectionHeading';
import { DotLine } from '@/components/ui/DotLine';
import { TechTagList } from '@/components/ui/TechTag';
import type { Copy } from '@/lib/types';

/**
 * Education and skills in one block, on the page's two lines. No rules:
 * education stands a row's distance above the skills, and the skill groups sit
 * closer to each other than to it, so they read as one list.
 */
export function BackgroundSection({ copy }: { copy: Copy }) {
  return (
    <section
      tabIndex={-1}
      id="background"
      aria-labelledby="background-heading"
      className="pt-section-space"
    >
      <SectionHeading id="background-heading">{copy.sections.background}</SectionHeading>

      <LabelRow
        label={copy.education.dates}
        /* Decorative: the school's name is the heading beside it, and an alt
           here would make a screen reader say it twice. */
        mark={<CompanyMark mark={copy.education.mark} alt="" />}
        tabular
      >
        <h3 className="m-0 text-heading font-medium">{copy.education.school}</h3>
        <p className="mt-0.5 text-body-15 text-ink-2">
          <DotLine>{copy.education.meta}</DotLine>
        </p>
        <p className="mt-2.5 max-w-measure text-body-15 text-ink-2">{copy.education.detail}</p>
      </LabelRow>

      <dl className="m-0 mt-row-space grid gap-5">
        {copy.skills.map((group) => (
          <LabelRow pair key={group.label} label={group.label}>
            <TechTagList items={group.items} />
          </LabelRow>
        ))}
      </dl>
    </section>
  );
}
