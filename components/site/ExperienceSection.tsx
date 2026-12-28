'use client';

import { DisclosureRow } from '@/components/site/DisclosureRow';
import { CompanyMark } from '@/components/site/CompanyMark';
import { LabelRow } from '@/components/site/LabelRow';
import { SectionHeading } from '@/components/site/SectionHeading';
import { TechTagList } from '@/components/ui/TechTag';
import { BulletList } from '@/components/ui/BulletList';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import type { Copy } from '@/lib/types';

interface Props {
  copy: Copy;
  openId: string | null;
  onToggle: (id: string) => void;
  onOpenProject: (id: string) => void;
}

export function ExperienceSection({ copy, openId, onToggle, onOpenProject }: Props) {
  const titleOf = (id: string) => copy.projects.find((p) => p.id === id)?.title ?? id;

  return (
    <section
      tabIndex={-1}
      id="experience"
      aria-labelledby="experience-heading"
      className="pt-section-space"
    >
      <SectionHeading id="experience-heading">{copy.sections.experience}</SectionHeading>
      <ul className="m-0 grid list-none gap-row-space p-0">
        {copy.experiences.map((item) => (
          <DisclosureRow
            key={item.id}
            id={item.id}
            meta={item.dates}
            title={item.role}
            summary={item.summary}
            open={openId === item.id}
            onToggle={onToggle}
            labels={copy.labels}
            subtitle={item.orgLine}
            mark={item.mark ? <CompanyMark mark={item.mark} alt={item.org} /> : undefined}
          >
            {item.groups.map((group) => (
              <LabelRow key={group.label} label={group.label}>
                <BulletList items={group.items} className="max-w-measure-wide" />
              </LabelRow>
            ))}

            <LabelRow label={copy.labels.technologies}>
              <TechTagList items={item.tech} />
            </LabelRow>

            {item.related.length > 0 ? (
              <LabelRow label={copy.labels.relatedWork} className="needs-script">
                <div className="flex flex-wrap gap-x-2 gap-y-3">
                  {item.related.map((id) => (
                    <Button
                      key={id}
                      variant="secondary"
                      size="sm"
                      wrap
                      iconRight={<Icon name="arrow-right" size={14} />}
                      onClick={() => onOpenProject(id)}
                    >
                      {titleOf(id)}
                    </Button>
                  ))}
                </div>
              </LabelRow>
            ) : null}
          </DisclosureRow>
        ))}
      </ul>
    </section>
  );
}
