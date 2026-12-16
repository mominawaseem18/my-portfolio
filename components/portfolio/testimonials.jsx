'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { TESTIMONIALS } from './data'
import { Container, SectionHeading, Accent } from './ui'

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const total = TESTIMONIALS.length
  const current = TESTIMONIALS[index]

  const prev = () => setIndex((i) => (i - 1 + total) % total)
  const next = () => setIndex((i) => (i + 1) % total)

  return (
    <section className="bg-soft py-20 md:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-5">
        <div className="flex flex-col gap-8 lg:col-span-2">
          <SectionHeading
            eyebrow="Testimonials"
            title={
              <>
                Built on good <Accent>collaboration.</Accent>
              </>
            }
            description="The best products come from teams that trust each other. Here's what clients say about working together."
          />
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="flex size-12 items-center justify-center rounded-full border border-line bg-background transition hover:border-sky hover:text-sky"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="flex size-12 items-center justify-center rounded-full bg-sky text-paper transition hover:bg-sky-light"
            >
              <ChevronRight className="size-5" />
            </button>
            <p className="ml-2 font-heading text-sm font-semibold text-muted" aria-live="polite">
              {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </p>
          </div>
        </div>

        <figure
          key={index}
          className="page-enter flex flex-col gap-8 rounded-2xl bg-navy p-8 text-paper md:p-12 lg:col-span-3"
        >
          <Quote className="size-10 text-sky-light" aria-hidden="true" />
          <blockquote className="text-pretty font-heading text-xl font-medium leading-relaxed md:text-2xl">
            {`"${current.quote}"`}
          </blockquote>
          <figcaption className="flex items-center gap-4 border-t border-line-dark pt-6">
            <span className="flex size-12 items-center justify-center rounded-full bg-sky font-heading font-bold text-paper">
              {current.name
                .replace('Dr. ', '')
                .split(' ')
                .map((p) => p[0])
                .join('')}
            </span>
            <div>
              <p className="font-semibold">{current.name}</p>
              <p className="text-sm text-muted-dark">{current.role}</p>
            </div>
          </figcaption>
        </figure>
      </Container>
    </section>
  )
}
