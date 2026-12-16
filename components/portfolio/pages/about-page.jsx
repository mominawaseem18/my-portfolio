import { ArrowRight, Award, Coffee, Globe2 } from 'lucide-react'
import { SKILLS } from '../data'
import { Container, Section, SectionHeading, Accent, Breadcrumb, PrimaryButton, OutlineButton } from '../ui'

const TIMELINE = [
  { year: '2023 — Now', role: 'Independent Product Engineer', org: 'Freelance & consulting' },
  { year: '2020 — 2023', role: 'Senior Frontend Engineer', org: 'Northwind Labs' },
  { year: '2018 — 2020', role: 'Frontend Developer', org: 'Brightline Studio' },
]

const VALUES = [
  { icon: Award, title: 'Craft over shortcuts', text: 'Details compound. I sweat the small stuff so your users never have to.' },
  { icon: Globe2, title: 'Accessible by default', text: 'Good products work for everyone, on every device and connection.' },
  { icon: Coffee, title: 'Calm collaboration', text: 'Clear updates, honest timelines, and no surprises at the finish line.' },
]

export default function AboutPage({ onNavigate }) {
  return (
    <>
      <section className="border-b border-line bg-soft py-16 md:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <Breadcrumb current="About" onNavigate={onNavigate} />
            <h1 className="text-balance text-4xl font-extrabold leading-tight md:text-6xl">
              {"Hi, I'm Alex. I turn "}
              <Accent>complex problems</Accent> into simple products.
            </h1>
            <p className="text-pretty text-lg leading-relaxed text-muted">
              {"For the past eight years I've partnered with founders, agencies, and product teams to design and build software people actually enjoy using. I care about performance, accessibility, and code that's a pleasure to maintain."}
            </p>
            <p className="text-pretty leading-relaxed text-muted">
              {"When I'm not shipping, you'll find me mentoring junior developers, contributing to open source, or hunting for the best espresso in town."}
            </p>
            <div className="flex flex-wrap gap-3">
              <PrimaryButton onClick={() => onNavigate('contact')}>
                {"Let's talk"} <ArrowRight className="size-4" aria-hidden="true" />
              </PrimaryButton>
              <OutlineButton onClick={() => onNavigate('projects')}>See my work</OutlineButton>
            </div>
          </div>
          <div className="mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-line bg-background">
            {/* REPLACE WITH MY PHOTO: /my-photo.png */}
            <img
              src="/my-photo.png"
              alt="Portrait of Alex Morgan"
              className="aspect-square w-full rounded-2xl"
              style={{ objectFit: 'cover', objectPosition: 'top' }}
            />
          </div>
        </Container>
      </section>

      <Section tone="dark">
        <Container className="flex flex-col gap-12">
          <SectionHeading
            dark
            eyebrow="Skills & tools"
            title={
              <>
                The <Accent dark>toolkit</Accent>
              </>
            }
            description="A focused stack I know deeply, so you get reliable results instead of experiments."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {SKILLS.map((group) => (
              <div key={group.group} className="flex flex-col gap-5 rounded-xl border border-line-dark bg-navy-2 p-8">
                <h3 className="text-lg font-bold text-sky-light">{group.group}</h3>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-line-dark px-3 py-1.5 text-sm font-medium text-paper"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="light">
        <Container className="grid gap-16 lg:grid-cols-2">
          <div className="flex flex-col gap-8">
            <SectionHeading
              eyebrow="Experience"
              title={
                <>
                  Where {"I've"} <Accent>been</Accent>
                </>
              }
            />
            <ol className="flex flex-col gap-6 border-l-2 border-line pl-6">
              {TIMELINE.map((t) => (
                <li key={t.year} className="relative flex flex-col gap-1">
                  <span
                    className="absolute -left-[31px] top-1.5 size-3 rounded-full bg-sky ring-4 ring-background"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-semibold uppercase tracking-widest text-sky">{t.year}</span>
                  <span className="font-heading text-lg font-bold">{t.role}</span>
                  <span className="text-sm text-muted">{t.org}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="flex flex-col gap-8">
            <SectionHeading
              eyebrow="Values"
              title={
                <>
                  What I <Accent>believe</Accent>
                </>
              }
            />
            <ul className="flex flex-col gap-4">
              {VALUES.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-4 rounded-xl border border-line bg-soft p-5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-background text-sky">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-bold">{title}</h3>
                    <p className="text-sm leading-relaxed text-muted">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>
    </>
  )
}
