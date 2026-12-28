'use client';

import type { CSSProperties } from 'react';
import { DisclosurePanel } from '@/components/site/DisclosurePanel';
import { DisclosureToggle } from '@/components/site/DisclosureToggle';
import { LabelRow } from '@/components/site/LabelRow';
import { ProjectTile } from '@/components/site/ProjectTile';
import { SectionHeading } from '@/components/site/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import { Prose } from '@/components/ui/Prose';
import { TechTagList } from '@/components/ui/TechTag';
import { TextLink } from '@/components/ui/TextLink';
import type { Copy, Project } from '@/lib/types';

/**
 * The grid rows a pair of projects takes: six its two cards share (picture,
 * title, dates, summary, pills, actions), one its two panels share, and one
 * for the second panel where both are open at once, which is only where no
 * script runs.
 */
const CARD_ROWS = 6;
const PAIR_ROWS = CARD_ROWS + 2;

/**
 * Everything about a project that does not need opening. The heading comes
 * first in the document and the picture is raised above it by its grid row, so
 * a screen reader hears what a thing is called before what it looks like.
 */
function ProjectCard({
  project,
  copy,
  open,
  onToggle,
  onShow,
}: {
  project: Project;
  copy: Copy;
  open: boolean;
  onToggle: (id: string) => void;
  onShow: (id: string) => void;
}) {
  const titleId = 'title-' + project.id;

  return (
    <article id={'row-' + project.id} aria-labelledby={titleId} className="work-card">
      <h3 id={titleId} className="row-start-2 m-0 mt-5 text-heading font-medium text-ink">
        {project.title}
      </h3>
      <div className="row-start-3 mt-0.5 flex flex-wrap items-center gap-x-4 gap-y-1">
        <span className="tabular text-body-14 text-ink-3">{project.dates}</span>
        {project.maintained ? <Badge>{copy.labels.maintained}</Badge> : null}
      </div>
      <p className="row-start-4 m-0 mt-2.5 max-w-measure text-body-15 text-ink-2">
        <Prose>{project.summary}</Prose>
      </p>

      <ProjectTile project={project} onOpen={() => onShow(project.id)} />

      <div className="row-start-5 mt-3.5">
        <TechTagList items={project.primary} />
      </div>

      {/* 32px and a 12px gap: where the links wrap, two lines of them are 44px
          apart, so no link's stretched target reaches into the toggle above it.
          `content-start` keeps the first of them level with the other card's.
          While the picture is under the pointer the toggle answers too, since
          pressing either does the same thing. */}
      <div className="row-start-6 mt-2.5 flex flex-wrap content-start items-center gap-x-5 gap-y-3 peer-hover/tile:[&>button]:text-ink">
        <DisclosureToggle
          id={project.id}
          title={project.title}
          open={open}
          onToggle={onToggle}
          labels={copy.labels}
        />
        {project.links.map((link) => (
          <TextLink
            key={link.href}
            href={link.href}
            tone="ink"
            external
            className="hit-y h-8 text-body-14"
          >
            {link.label}
            <span className="sr-only"> {project.title}</span>
          </TextLink>
        ))}
      </div>
    </article>
  );
}

/**
 * The work, on the page and not behind it: every project with its picture
 * showing, two to a line. The details still open in place, and hold only
 * words, because the picture is already there.
 *
 * In the document a project's panel follows its card, which is the order a
 * phone, a keyboard and a screen reader get. From 768px the panel stands under
 * the pair instead, across the page's two lines, and the two panels of a pair
 * share that place: opening one while the other is open swaps the words where
 * they stand (see DisclosurePanel). .work-grid in globals.css lays it out.
 */
export function WorkSection({
  copy,
  openId,
  onToggle,
  onShow,
}: {
  copy: Copy;
  openId: string | null;
  /** The toggle: open or shut, and nothing on the page moves but the panel. */
  onToggle: (id: string) => void;
  /** The picture: the same, and the page brings the details into view. */
  onShow: (id: string) => void;
}) {
  return (
    <section
      tabIndex={-1}
      id="work"
      aria-labelledby="work-heading"
      className="enter enter-5 pt-section-space-first"
    >
      <SectionHeading id="work-heading">{copy.sections.work}</SectionHeading>
      <ul className="work-grid m-0 list-none p-0">
        {copy.projects.map((project, index) => {
          const side = index % 2;
          const first = ((index - side) / 2) * PAIR_ROWS + 1;
          const beside = copy.projects[side ? index - 1 : index + 1]?.id;

          return (
            <li
              key={project.id}
              className="work-item"
              style={
                {
                  '--card-column': side + 1,
                  '--card-row': first,
                  '--panel-row': first + CARD_ROWS,
                  '--panel-row-alone': first + CARD_ROWS + side,
                } as CSSProperties
              }
            >
              <ProjectCard
                project={project}
                copy={copy}
                open={openId === project.id}
                onToggle={onToggle}
                onShow={onShow}
              />
              <DisclosurePanel
                id={project.id}
                open={openId === project.id}
                beside={beside}
                besideOpen={beside !== undefined && openId === beside}
                className="work-panel"
              >
                {/* Which of the two above this belongs to. Where it follows its
                    own card there is nothing to say, and to a screen reader the
                    region already has this name. */}
                <div
                  aria-hidden="true"
                  className="hidden text-heading font-medium text-ink md:block md:pt-5 print:hidden"
                >
                  {project.title}
                </div>
                {project.sections.map((section) => (
                  <LabelRow key={section.label} label={section.label}>
                    <p className="m-0 max-w-measure-wide text-body-15 text-ink-2">
                      <Prose>{section.text}</Prose>
                    </p>
                  </LabelRow>
                ))}
                <LabelRow label={copy.labels.stack}>
                  <TechTagList items={project.stack} />
                </LabelRow>
                <LabelRow label={copy.labels.status}>
                  <p className="m-0 max-w-measure-wide text-body-15 text-ink-2">
                    <Prose>{project.status}</Prose>
                  </p>
                </LabelRow>
              </DisclosurePanel>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
