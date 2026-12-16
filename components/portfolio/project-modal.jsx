'use client'

import { useEffect, useRef } from 'react'
import { X, TrendingUp, Calendar } from 'lucide-react'

export default function ProjectModal({ project, onClose, onContact }) {
  const closeRef = useRef(null)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    if (!project) return
    const onKey = (e) => e.key === 'Escape' && onCloseRef.current()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [project])

  if (!project) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-navy/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="page-enter max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-2xl bg-background sm:rounded-2xl"
      >
        <div className="relative">
          <img
            src={project.image || '/placeholder.svg'}
            alt={`${project.title} interface preview`}
            className="aspect-[16/8] w-full object-cover"
          />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full bg-navy text-paper hover:bg-sky"
          >
            <X className="size-5" />
          </button>
        </div>
        <div className="flex flex-col gap-5 p-6 md:p-10">
          <span className="text-xs font-semibold uppercase tracking-widest text-sky">{project.category}</span>
          <h2 id="project-modal-title" className="text-balance text-3xl font-bold">
            {project.title}
          </h2>
          <p className="leading-relaxed text-muted">{project.details}</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-lg border border-line bg-soft p-4">
              <TrendingUp className="size-5 text-sky" aria-hidden="true" />
              <div>
                <p className="text-xs text-muted">Outcome</p>
                <p className="font-semibold">{project.result}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border border-line bg-soft p-4">
              <Calendar className="size-5 text-sky" aria-hidden="true" />
              <div>
                <p className="text-xs text-muted">Year</p>
                <p className="font-semibold">{project.year}</p>
              </div>
            </div>
          </div>
          <ul className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li key={tag} className="rounded-md bg-soft px-3 py-1 text-xs font-medium text-foreground">
                {tag}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={onContact}
              className="rounded-lg bg-sky px-5 py-3 text-sm font-semibold text-paper hover:bg-sky-light"
            >
              Start a similar project
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-line px-5 py-3 text-sm font-semibold hover:border-sky hover:text-sky"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
