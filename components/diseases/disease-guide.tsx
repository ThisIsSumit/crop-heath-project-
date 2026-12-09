"use client";

import { BookMarked, CircleCheck, ExternalLink, FlaskConical, Leaf, PhoneCall, ShieldCheck, Sprout, Stethoscope, Tractor, Bug } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useLanguage } from "@/lib/i18n/provider";
import type { BilingualItem, DiseaseDetail, ManagementItem, ManagementType } from "@/lib/types";

const PRACTICE_TYPES = ["CULTURAL", "BIOLOGICAL", "CHEMICAL"] as const satisfies readonly ManagementType[];
const PRACTICE_ICONS: Record<(typeof PRACTICE_TYPES)[number], LucideIcon> = {
  CULTURAL: Tractor,
  BIOLOGICAL: Bug,
  CHEMICAL: FlaskConical,
};

function Title({ icon: Icon, children }: { icon: LucideIcon; children: string }) {
  return (
    <span className="flex items-center gap-3">
      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-leaf-soft text-forest">
        <Icon className="size-5" aria-hidden />
      </span>
      {children}
    </span>
  );
}

function BulletList({ items, icon: Icon = CircleCheck }: { items: BilingualItem[]; icon?: LucideIcon }) {
  const { l } = useLanguage();
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item.id} className="flex gap-3 text-base text-ink">
          <Icon className="mt-1 size-5 shrink-0 text-leaf" aria-hidden />
          <span>{l(item.description, item.hindiDescription)}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Full, expandable disease guidance rendered from the database record.
 * Shared by the disease detail page and the diagnosis report.
 */
export function DiseaseGuide({ disease }: { disease: DiseaseDetail }) {
  const { t, l } = useLanguage();
  const byType = (type: ManagementType) => disease.managements.filter((m) => m.type === type);
  const practices = PRACTICE_TYPES.map((type) => ({ type, items: byType(type) })).filter((g) => g.items.length > 0);
  const prevention = byType("PREVENTION");
  const expert = byType("EXPERT");

  return (
    <div className="space-y-4">
      <section className="rounded-3xl border border-line bg-white p-6 shadow-card sm:p-8" aria-labelledby="overview-title">
        <h2 id="overview-title" className="text-xl font-bold text-ink">
          <Title icon={Leaf}>{t.diseaseDetail.overview}</Title>
        </h2>
        <p className="mt-4 text-lg text-ink/90">{l(disease.description, disease.hindiDescription)}</p>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold text-muted">{t.diseaseDetail.affectedParts}:</span>
          {disease.affectedParts.map((part) => (
            <span key={part} className="rounded-full bg-cream px-3 py-1 text-sm font-medium text-forest">
              {t.plantPart[part]}
            </span>
          ))}
        </div>
      </section>

      <Accordion type="multiple" defaultValue={["symptoms", "management", "expert"]} className="space-y-4">
        <AccordionItem value="symptoms">
          <AccordionTrigger>
            <Title icon={Stethoscope}>{t.diseaseDetail.symptoms}</Title>
          </AccordionTrigger>
          <AccordionContent>
            <BulletList items={disease.symptoms} />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="causes">
          <AccordionTrigger>
            <Title icon={Sprout}>{t.diseaseDetail.causes}</Title>
          </AccordionTrigger>
          <AccordionContent>
            <p className="text-base text-ink">{l(disease.causes, disease.hindiCauses)}</p>
          </AccordionContent>
        </AccordionItem>

        {practices.length > 0 && (
          <AccordionItem value="management">
            <AccordionTrigger>
              <Title icon={Tractor}>{t.diseaseDetail.management}</Title>
            </AccordionTrigger>
            <AccordionContent className="space-y-6">
              {practices.map(({ type, items }) => (
                <ManagementGroup key={type} type={type} items={items} icon={PRACTICE_ICONS[type]} />
              ))}
            </AccordionContent>
          </AccordionItem>
        )}

        {prevention.length > 0 && (
          <AccordionItem value="prevention">
            <AccordionTrigger>
              <Title icon={ShieldCheck}>{t.diseaseDetail.prevention}</Title>
            </AccordionTrigger>
            <AccordionContent>
              <BulletList items={prevention} icon={ShieldCheck} />
            </AccordionContent>
          </AccordionItem>
        )}

        {expert.length > 0 && (
          <AccordionItem value="expert" className="border-sun bg-sun-soft/60">
            <AccordionTrigger>
              <Title icon={PhoneCall}>{t.diseaseDetail.expert}</Title>
            </AccordionTrigger>
            <AccordionContent>
              <BulletList items={expert} icon={PhoneCall} />
            </AccordionContent>
          </AccordionItem>
        )}

        {disease.sources.length > 0 && (
          <AccordionItem value="sources">
            <AccordionTrigger>
              <Title icon={BookMarked}>{t.diseaseDetail.sources}</Title>
            </AccordionTrigger>
            <AccordionContent>
              <p className="mb-4 text-sm text-muted">{t.diseaseDetail.sourcesNote}</p>
              <ul className="space-y-3">
                {disease.sources.map((s) => (
                  <li key={s.id}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={t.common.newTab}
                      className="group flex items-start justify-between gap-4 rounded-2xl border border-line p-4 transition-colors hover:border-leaf hover:bg-leaf-soft/50"
                    >
                      <span>
                        <span className="block font-semibold text-ink group-hover:text-forest">{s.title}</span>
                        <span className="mt-0.5 block text-sm text-muted">{s.organization}</span>
                      </span>
                      <ExternalLink className="mt-1 size-4 shrink-0 text-muted" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        )}
      </Accordion>
    </div>
  );
}

function ManagementGroup({ type, items, icon: Icon }: { type: ManagementType; items: ManagementItem[]; icon: LucideIcon }) {
  const { t, l } = useLanguage();
  return (
    <div>
      <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold tracking-wide text-forest uppercase">
        <Icon className="size-4 text-leaf" aria-hidden /> {t.managementType[type]}
      </h3>
      <ul className="space-y-3">
        {items.map((item) => (
          <li
            key={item.id}
            className={type === "CHEMICAL" ? "rounded-2xl border border-sun/70 bg-sun-soft/50 p-4 text-base text-ink" : "flex gap-3 text-base text-ink"}
          >
            {type !== "CHEMICAL" && <CircleCheck className="mt-1 size-5 shrink-0 text-leaf" aria-hidden />}
            <span>{l(item.description, item.hindiDescription)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
