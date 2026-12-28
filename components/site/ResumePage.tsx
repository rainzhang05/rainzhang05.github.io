import { ButtonLink } from '@/components/ui/Button';
import { DotLine } from '@/components/ui/DotLine';
import { Icon } from '@/components/ui/Icon';
import { Prose } from '@/components/ui/Prose';
import { SectionHeading } from '@/components/site/SectionHeading';
import { SiteHeader } from '@/components/site/SiteHeader';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SkipLink } from '@/components/site/SkipLink';
import { MetaLine, ResumeEntry } from '@/components/site/ResumeEntry';
import { localeHome, resumeFile, resumePage, site, type Locale } from '@/lib/site';
import type { Copy, ResumeCopy } from '@/lib/types';

/**
 * The resume, as a page rather than a download.
 *
 * Everything on it is the PDF's own text (see lib/content/resume.en.ts). Apart
 * from the header it shares with the home page, it is server components all
 * the way down: no state, no handlers, nothing of its own to hydrate — which
 * is also why it does not reuse PortfolioPage.
 *
 * It is set like the printed document — a masthead, rules, a second column —
 * between the same two edges as the header above it and the footer below. The
 * download is part of the masthead: the button is the one thing here that is
 * not in the PDF, and it is not on paper either.
 *
 * The header and footer are the site's, but every in-page link on them points
 * at a section of the *home* page, so they are given that page's address to
 * hang their hashes off. There is no section dock: it needs the five home
 * sections to watch and would be a dead rail here.
 */
export function ResumePage({
  copy,
  resume,
  locale,
}: {
  copy: Copy;
  resume: ResumeCopy;
  locale: Locale;
}) {
  const home = localeHome[locale];

  return (
    <div
      id="top"
      className="mx-auto box-border w-full max-w-container px-gutter-mobile sm:px-gutter"
    >
      <SkipLink label={copy.labels.skipToContent} className="resume-chrome" />

      <div className="resume-chrome">
        <SiteHeader
          name={site.name}
          links={copy.nav}
          locale={locale}
          homeHref={home}
          localeHrefs={resumePage}
          currentId="resume"
          themeLabels={copy.labels.theme}
          navigationLabels={copy.labels.navigation}
        />
      </div>

      <main id="main" tabIndex={-1} className="resume-sheet pb-4 pt-hero">
        <header className="resume-masthead enter enter-1 grid gap-x-10 gap-y-6 border-b border-rule pb-8 md:grid-cols-[minmax(0,1fr)_auto]">
          <div className="min-w-0">
            <h1 className="m-0 text-display-2 font-normal">{site.name}</h1>
            <p className="mt-1.5 text-body-lg text-ink-2">
              <DotLine>{resume.tagline}</DotLine>
            </p>
          </div>

          {/* Lines of 24px, because three of the four are links stacked on one
              another: that is the least a target may be, and a phone gets a
              little air between them as well. */}
          <div className="resume-contact grid content-start gap-1 text-caption text-ink-2 md:row-span-2 md:justify-items-end md:gap-0 md:pt-1.5 md:text-right">
            {resume.contact.map((line) => (
              <MetaLine
                key={line[0].text}
                parts={line}
                className="text-caption leading-6 text-ink-2"
                linkClassName="h-6"
              />
            ))}
          </div>

          <div className="resume-chrome self-end">
            <ButtonLink
              href={resumeFile[locale]}
              download
              icon={<Icon name="download" size={16} />}
            >
              {resume.download}
            </ButtonLink>
          </div>
        </header>

        <div className="resume-columns enter enter-2 mt-12 grid gap-y-12 md:grid-cols-[minmax(0,1fr)_var(--resume-aside)] md:gap-x-10 md:gap-y-0">
          <div className="min-w-0">
            <section aria-labelledby="resume-experience">
              <SectionHeading id="resume-experience" rule>
                {resume.headings.experience}
              </SectionHeading>
              <ul className="m-0 list-none p-0">
                {resume.experience.map((entry) => (
                  <ResumeEntry key={entry.id} entry={entry} meta="org" />
                ))}
              </ul>
            </section>

            <section aria-labelledby="resume-projects" className="pt-section">
              <SectionHeading id="resume-projects" rule>
                {resume.headings.projects}
              </SectionHeading>
              <ul className="m-0 list-none p-0">
                {resume.projects.map((entry) => (
                  <ResumeEntry key={entry.id} entry={entry} meta="stack" />
                ))}
              </ul>
            </section>
          </div>

          <aside className="resume-aside min-w-0 md:border-l md:border-rule md:pl-10">
            <section aria-labelledby="resume-skills">
              <SectionHeading id="resume-skills" rule>
                {resume.headings.skills}
              </SectionHeading>
              <dl className="m-0 mt-5 grid gap-4">
                {resume.skills.map((group) => (
                  <div key={group.id}>
                    <dt className="text-body-14 font-medium text-ink">{group.label}</dt>
                    <dd className="m-0 mt-0.5 text-body-14 text-ink-2">
                      <Prose>{group.items}</Prose>
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <section aria-labelledby="resume-education" className="pt-section">
              <SectionHeading id="resume-education" rule>
                {resume.headings.education}
              </SectionHeading>
              <div className="mt-5 grid gap-0.5">
                <p className="m-0 text-body-15 font-medium text-ink">{resume.education.school}</p>
                {resume.education.lines.map((line) => (
                  <p key={line} className="m-0 text-body-14 text-ink-2">
                    {line}
                  </p>
                ))}
                <div className="mt-2 grid gap-0.5">
                  {resume.education.notes.map((note) => (
                    <p key={note} className="m-0 text-caption text-ink-3">
                      <DotLine>{note}</DotLine>
                    </p>
                  ))}
                </div>
              </div>
            </section>
          </aside>
        </div>
      </main>

      <div className="resume-chrome">
        <SiteFooter copy={copy} sectionBase={home} />
      </div>
    </div>
  );
}
