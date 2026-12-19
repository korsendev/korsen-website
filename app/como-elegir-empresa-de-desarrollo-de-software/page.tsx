import type { Metadata } from "next"
import { CtaFinal } from "@/components/cta-final"
import { FaqList } from "@/components/faq"
import { PageHero } from "@/components/page-hero"
import { Reveal } from "@/components/reveal"
import { Section } from "@/components/section"
import { SectionHeader } from "@/components/section-header"
import { Button } from "@/components/ui/button"
import { CheckList } from "@/components/ui/check-list"
import { MnCard } from "@/components/ui/mn-card"
import { CTA } from "@/lib/content/global"
import { GUIA as C } from "@/lib/content/guia-eleccion"
import { JsonLd, faqLd, pageLd } from "@/lib/seo"

export const metadata: Metadata = {
  title: { absolute: C.seoTitle },
  description: C.seoDescription,
  alternates: { canonical: `/${C.slug}` },
}

export default function GuiaPage() {
  return (
    <>
      <JsonLd data={pageLd({ type: "WebPage", path: `/${C.slug}`, name: C.seoTitle, description: C.seoDescription })} />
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

      <Section id="criterios" band>
        <SectionHeader label={C.criteriaLabel} title={C.criteriaTitle} />
        <ul className="mn-grid mn-grid--2 mn-sec-body">
          {C.criteria.map((c, i) => (
            <li key={c.t}>
              <Reveal delay={(i % 2) * 60}>
                <MnCard>
                  <h3 className="mn-h3 text-[20px]">{c.t}</h3>
                  <p className="mn-body mt-3">{c.q}</p>
                  <p className="mn-body mt-3 text-[var(--mn-text)]">
                    <strong>MAYNODE:</strong> {c.m}
                  </p>
                </MnCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="alertas">
        <SectionHeader label={C.youLabel} title={C.youTitle} />
        <div className="mn-sec-body max-w-[980px]">
          <MnCard>
            <CheckList items={[...C.flags]} variant="chev" />
          </MnCard>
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
