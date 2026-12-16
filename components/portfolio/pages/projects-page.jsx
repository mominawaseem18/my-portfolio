'use client'

import { useMemo, useState } from 'react'
import { Search, ArrowRight, SlidersHorizontal } from 'lucide-react'
import { PROJECTS, PROJECT_CATEGORIES } from '../data'
import { Container, Section, SectionHeading, Accent, PageBanner, PrimaryButton, OutlineButton } from '../ui'
import ProjectCard from '../project-card'
import ProjectModal from '../project-modal'

export default function ProjectsPage({ onNavigate }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [selected, setSelected] = useState(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return PROJECTS.filter((p) => {
      const matchesCategory = category === 'All' || p.category === category
      const haystack = `${p.title} ${p.description} ${p.tags.join(' ')} ${p.category}`.toLowerCase()
      return matchesCategory && (!q || haystack.includes(q))
    })
  }, [query, category])

  return (
    <>
      <PageBanner
        crumb="Projects"
        onNavigate={onNavigate}
        title={
          <>
            Engineering Scalable <Accent>Digital Products</Accent>
          </>
        }
        description="Case studies from fintech, healthcare, commerce, and SaaS — each one built for performance, accessibility, and measurable business results."
        actions={
          <>
            <PrimaryButton onClick={() => onNavigate('contact')}>
              Start your project <ArrowRight className="size-4" aria-hidden="true" />
            </PrimaryButton>
            <OutlineButton onClick={() => onNavigate('services')}>Explore services</OutlineButton>
          </>
        }
      />

      <Section tone="dark">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            dark
            eyebrow="Portfolio"
            title={
              <>
                Success <Accent dark>Stories</Accent>
              </>
            }
            description="Search by name or technology, or filter by industry. Click any project to see the full story."
          />

          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="relative flex-1">
              <span className="sr-only">Search projects</span>
              <Search
                className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-dark"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, e.g. React, dashboard…"
                className="w-full rounded-lg border border-line-dark bg-navy-2 py-3 pl-11 pr-4 text-sm text-paper outline-none placeholder:text-muted-dark focus:border-sky-light"
              />
            </label>
            <label className="relative sm:w-56">
              <span className="sr-only">Filter by category</span>
              <SlidersHorizontal
                className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-dark"
                aria-hidden="true"
              />
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full appearance-none rounded-lg border border-line-dark bg-navy-2 py-3 pl-11 pr-4 text-sm text-paper outline-none focus:border-sky-light"
              >
                {PROJECT_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c === 'All' ? 'All categories' : c}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <p className="text-sm text-muted-dark" aria-live="polite">
            Showing {filtered.length} of {PROJECTS.length} projects
          </p>

          {filtered.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((p) => (
                <ProjectCard key={p.id} project={p} onOpen={setSelected} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4 rounded-xl border border-dashed border-line-dark p-12 text-center">
              <p className="text-lg font-semibold">No projects match your search.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setCategory('All')
                }}
                className="text-sm font-semibold text-sky-light hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}
        </Container>
      </Section>

      <ProjectModal
        project={selected}
        onClose={() => setSelected(null)}
        onContact={() => {
          setSelected(null)
          onNavigate('contact')
        }}
      />
    </>
  )
}
