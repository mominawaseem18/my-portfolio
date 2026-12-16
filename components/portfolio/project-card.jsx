import { ArrowUpRight } from 'lucide-react'

export default function ProjectCard({ project, onOpen }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-line-dark bg-navy-2 transition hover:-translate-y-1 hover:border-sky-light">
      <button
        type="button"
        onClick={() => onOpen?.(project)}
        className="flex h-full flex-col text-left focus-visible:outline-2 focus-visible:outline-sky-light"
        aria-label={`View details for ${project.title}`}
      >
        <div className="thumb-frame border-b border-line-dark p-4">
          <div className="overflow-hidden rounded-lg border border-line-dark">
            <div className="flex items-center gap-1.5 bg-navy px-3 py-2" aria-hidden="true">
              <span className="size-2 rounded-full bg-line-dark" />
              <span className="size-2 rounded-full bg-line-dark" />
              <span className="size-2 rounded-full bg-line-dark" />
            </div>
            <img
              src={project.image || '/placeholder.svg'}
              alt={`${project.title} interface preview`}
              className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105"
              loading="lazy"
            />
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-3 p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-widest text-sky-light">{project.category}</span>
            <ArrowUpRight
              className="size-4 text-muted-dark transition group-hover:text-sky-light"
              aria-hidden="true"
            />
          </div>
          <h3 className="text-xl font-bold text-paper">{project.title}</h3>
          <p className="flex-1 text-sm leading-relaxed text-muted-dark">{project.description}</p>
          <ul className="flex flex-wrap gap-2 pt-2">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-md border border-line-dark px-2.5 py-1 text-xs font-medium text-muted-dark"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </button>
    </article>
  )
}
