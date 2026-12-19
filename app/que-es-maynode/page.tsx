import type { Metadata } from "next"
import { CtaFinal } from "@/components/cta-final"
import { FaqList } from "@/components/faq"
import { PageHero } from "@/components/page-hero"
import { Section } from "@/components/section"
import { SectionHeader } from "@/components/section-header"
import { Button } from "@/components/ui/button"
import { MnCard } from "@/components/ui/mn-card"
import { CTA } from "@/lib/content/global"
import { QUE_ES as C } from "@/lib/content/que-es"
import { JsonLd, faqLd, pageLd } from "@/lib/seo"

export const metadata: Metadata = {
  title: { absolute: C.seoTitle },
  description: C.seoDescription,
  alternates: { canonical: `/${C.slug}` },
}

export default function QueEsMaynodePage() {
  return (
    <>
      <JsonLd data={pageLd({ type: "AboutPage", path: `/${C.slug}`, name: C.seoTitle, description: C.seoDescription })} />
      <JsonLd data={faqLd(C.faqs)} />
      <PageHero
        crumbs={[{ label: C.crumb }]}
        label={C.label}
        title={C.title}
        accent={C.accent}
        intro={C.lead}
        actions={
          <Button href="/diagnostico" arrow>
            {CTA.primary}
          </Button>
        }
      />

      <Section id="resumen" band>
        <SectionHeader label={C.summaryLabel} title={C.summaryTitle} />
        <div className="mn-sec-body max-w-[980px]">
          <MnCard>
            <dl className="divide-y divide-[var(--mn-border-1)]">
              {C.summary.map((r) => (
                <div key={r.k} className="grid gap-1 py-3 sm:grid-cols-[200px_1fr] sm:gap-6">
                  <dt className="mn-code text-sm text-[var(--mn-text-2)]">{r.k}</dt>
                  <dd className="mn-body">{r.v}</dd>
                </div>
              ))}
            </dl>
          </MnCard>
        </div>
      </Section>

      <Section id="que-hace">
        <SectionHeader label="SERVICIOS" title={C.doTitle} />
        <div className="mn-sec-body max-w-[980px] space-y-10">
          <p className="mn-lead">{C.doText}</p>
          <div>
            <h2 className="mn-h2">{C.nameTitle}</h2>
            <p className="mn-lead mt-3">{C.nameText}</p>
          </div>
          <div>
            <h2 className="mn-h2">{C.notTitle}</h2>
            <p className="mn-lead mt-3">{C.notText}</p>
          </div>
        </div>
      </Section>

      <Section id="preguntas" band>
        <SectionHeader label={C.faqLabel} title={C.faqTitle} />
        <div className="mn-sec-body max-w-[980px]">
          <FaqList items={[...C.faqs]} />
        </div>
      </Section>

      <CtaFinal />
    </>
  )
}
