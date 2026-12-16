import { Code2, Briefcase, AtSign, Mail } from 'lucide-react'
import { NAV_LINKS, CONTACT, SERVICES } from './data'
import { Container } from './ui'
import { Logo } from './header'

const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com', icon: Code2 },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: Briefcase },
  { label: 'X (Twitter)', href: 'https://x.com', icon: AtSign },
  { label: 'Email', href: `mailto:${CONTACT.email}`, icon: Mail },
]

export default function Footer({ onNavigate }) {
  return (
    <footer className="border-t border-line-dark bg-navy text-paper">
      <Container className="grid gap-12 py-16 md:grid-cols-4">
        <div className="flex flex-col gap-4 md:col-span-2">
          <Logo dark onClick={() => onNavigate('home')} />
          <p className="max-w-sm leading-relaxed text-muted-dark">
            Product engineer crafting fast, accessible, and thoughtfully designed web experiences for ambitious teams.
          </p>
          <ul className="flex gap-3">
            {SOCIALS.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  aria-label={label}
                  className="flex size-10 items-center justify-center rounded-lg border border-line-dark text-muted-dark transition hover:border-sky-light hover:text-sky-light"
                >
                  <Icon className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-paper">Pages</h2>
          <ul className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(link.id)}
                  className="text-sm text-muted-dark transition hover:text-sky-light"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-paper">Services</h2>
          <ul className="flex flex-col gap-2">
            {SERVICES.map((s) => (
              <li key={s.title}>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="text-left text-sm text-muted-dark transition hover:text-sky-light"
                >
                  {s.title}
                </button>
              </li>
            ))}
          </ul>
          <a href={`mailto:${CONTACT.email}`} className="text-sm font-medium text-sky-light hover:underline">
            {CONTACT.email}
          </a>
        </div>
      </Container>
      <div className="border-t border-line-dark">
        <Container className="flex flex-col items-center justify-between gap-2 py-6 text-xs text-muted-dark sm:flex-row">
          <p>
            {'© 2026 '}
            {CONTACT.name}. All rights reserved.
          </p>
          <p>Designed & built with React and Tailwind CSS.</p>
        </Container>
      </div>
    </footer>
  )
}
