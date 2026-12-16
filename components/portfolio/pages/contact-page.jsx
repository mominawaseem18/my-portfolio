import { Mail, Phone, MapPin, CalendarClock } from 'lucide-react'
import { CONTACT } from '../data'
import { Container, Section, Accent, PageBanner } from '../ui'
import ContactForm from '../contact-form'

const DETAILS = [
  { icon: Mail, label: 'Email', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: Phone, label: 'Phone', value: CONTACT.phone, href: `tel:${CONTACT.phone.replace(/[^\d+]/g, '')}` },
  { icon: MapPin, label: 'Location', value: CONTACT.location },
  { icon: CalendarClock, label: 'Availability', value: CONTACT.availability },
]

export default function ContactPage({ onNavigate }) {
  return (
    <>
      <PageBanner
        crumb="Contact"
        onNavigate={onNavigate}
        title={
          <>
            {"Let's start a "}
            <Accent>conversation.</Accent>
          </>
        }
        description="Tell me about your project, timeline, and goals. I reply to every inquiry within one business day."
      />

      <Section tone="light">
        <Container className="grid gap-12 lg:grid-cols-5">
          <aside className="flex flex-col gap-6 lg:col-span-2">
            <div className="flex flex-col gap-5 rounded-2xl bg-navy p-8 text-paper">
              <h2 className="text-2xl font-bold">Direct contact</h2>
              <p className="leading-relaxed text-muted-dark">Prefer email or a quick call? Reach me directly.</p>
              <ul className="flex flex-col gap-5">
                {DETAILS.map(({ icon: Icon, label, value, href }) => (
                  <li key={label} className="flex items-start gap-4">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-line-dark text-sky-light">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <div className="flex flex-col">
                      <span className="text-xs uppercase tracking-widest text-muted-dark">{label}</span>
                      {href ? (
                        <a href={href} className="font-medium hover:text-sky-light">
                          {value}
                        </a>
                      ) : (
                        <span className="font-medium">{value}</span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
          <div className="lg:col-span-3">
            <ContactForm showBudget />
          </div>
        </Container>
      </Section>
    </>
  )
}
