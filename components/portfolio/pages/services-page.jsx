'use client'

import { useState } from 'react'
import { ArrowRight, Plus, Minus } from 'lucide-react'
import { SERVICES, EXTRA_SERVICES, FAQS } from '../data'
import { Container, Section, SectionHeading, Accent, PageBanner, PrimaryButton, OutlineButton } from '../ui'
import { ServicesGrid, ProcessSteps } from './home-page'

function Faqs() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <ul className="flex flex-col divide-y divide-line rounded-2xl border border-line bg-background">
      {FAQS.map((faq, i) => {
        const open = openIndex === i
        return (
          <li key={faq.q}>
            <h3>
              <button
                type="button"
                onClick={() => setOpenIndex(open ? -1 : i)}
                aria-expanded={open}
                aria-controls={`faq-${i}`}
                className="flex w-full items-center justify-between gap-4 p-6 text-left font-heading text-lg font-semibold hover:text-sky"
              >
                {faq.q}
                <span
                  className={`flex size-8 shrink-0 items-center justify-center rounded-full ${
                    open ? 'bg-sky text-paper' : 'bg-soft text-foreground'
                  }`}
                >
                  {open ? <Minus className="size-4" aria-hidden="true" /> : <Plus className="size-4" aria-hidden="true" />}
                </span>
              </button>
            </h3>
            {open && (
              <p id={`faq-${i}`} className="page-enter px-6 pb-6 leading-relaxed text-muted">
                {faq.a}
              </p>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export default function ServicesPage({ onNavigate }) {
  return (
    <>
      <PageBanner
        crumb="Services"
        onNavigate={onNavigate}
        title={
          <>
            Design and engineering, <Accent>end to end.</Accent>
          </>
        }
        description="Whether you need a polished marketing site, a complex web application, or a senior partner to level up your team — I can help."
        actions={
          <>
            <PrimaryButton onClick={() => onNavigate('contact')}>
              Book a discovery call <ArrowRight className="size-4" aria-hidden="true" />
            </PrimaryButton>
            <OutlineButton onClick={() => onNavigate('projects')}>See case studies</OutlineButton>
          </>
        }
      />

      <Section tone="dark">
        <Container className="flex flex-col gap-12">
          <SectionHeading
            dark
            eyebrow="Core services"
            title={
              <>
                What I can <Accent dark>do for you</Accent>
              </>
            }
            description="Flexible engagements, from a single sprint to a long-term partnership."
          />
          <ServicesGrid items={SERVICES} />
          <ServicesGrid items={EXTRA_SERVICES} />
        </Container>
      </Section>

      <Section tone="light">
        <Container className="flex flex-col gap-12">
          <SectionHeading
            eyebrow="Workflow"
            title={
              <>
                A process built for <Accent>clarity</Accent>
              </>
            }
            description="Four focused phases with clear deliverables and checkpoints."
          />
          <ProcessSteps />
        </Container>
      </Section>

      <Section tone="soft">
        <Container className="grid gap-12 lg:grid-cols-5">
          <div className="flex flex-col gap-6 lg:col-span-2">
            <SectionHeading
              eyebrow="FAQ"
              title={
                <>
                  Questions, <Accent>answered.</Accent>
                </>
              }
              description="Can't find what you're looking for? Reach out and I'll happily walk you through it."
            />
            <div>
              <PrimaryButton onClick={() => onNavigate('contact')}>Ask a question</PrimaryButton>
            </div>
          </div>
          <div className="lg:col-span-3">
            <Faqs />
          </div>
        </Container>
      </Section>
    </>
  )
}
