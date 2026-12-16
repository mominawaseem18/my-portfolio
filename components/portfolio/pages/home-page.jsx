"use client";

import { useState } from "react";
import {
  ArrowRight,
  Star,
  Clock,
  ShieldCheck,
  Check,
  Sparkles,
  UserRound,
  Mail,
  MapPin,
} from "lucide-react";
import { TECH_STACK, SERVICES, PROCESS, PROJECTS, CONTACT } from "../data";
import {
  Container,
  Section,
  SectionHeading,
  Accent,
  PrimaryButton,
  OutlineButton,
} from "../ui";
import ProjectCard from "../project-card";
import ProjectModal from "../project-modal";
import Testimonials from "../testimonials";
import ContactForm from "../contact-form";

const BADGES = [
  { icon: Star, value: "50+", label: "Projects shipped" },
  { icon: Clock, value: "8 yrs", label: "Experience" },
  { icon: ShieldCheck, value: "98%", label: "Client retention" },
];

function Hero({ onNavigate }) {
  return (
    <section className="bg-background py-16 md:py-24">
      <Container className="grid items-center gap-14 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-soft px-3 py-1.5 text-xs font-semibold text-muted">
            <span className="size-2 rounded-full bg-sky" aria-hidden="true" />
            Full-stack developer · {CONTACT.availability}
          </p>
          <h1 className="text-balance text-4xl font-extrabold leading-[1.1] md:text-6xl">
            I build digital experiences that <Accent>empower</Accent>{" "}
            businesses.
          </h1>
          <p className="max-w-lg text-pretty text-lg leading-relaxed text-muted">
            {
              "I'm Momna— a product engineer helping startups and established teams turn ideas into fast, accessible, and beautifully crafted web applications."
            }
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <PrimaryButton onClick={() => onNavigate("contact")}>
              Start a project{" "}
              <ArrowRight className="size-4" aria-hidden="true" />
            </PrimaryButton>
            <button
              type="button"
              onClick={() => onNavigate("projects")}
              className="group inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-sky"
            >
              View my work
              <ArrowRight
                className="size-4 transition group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
          <ul className="grid grid-cols-3 gap-3 pt-4">
            {BADGES.map(({ icon: Icon, value, label }) => (
              <li
                key={label}
                className="flex flex-col gap-1 rounded-xl border border-line p-4"
              >
                <Icon className="size-4 text-sky" aria-hidden="true" />
                <span className="font-heading text-xl font-bold">{value}</span>
                <span className="text-xs text-muted">{label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="overflow-hidden rounded-2xl border border-line bg-soft">
            {/* REPLACE WITH MY PHOTO: /my-photo.png */}
            <img
              src="/my-photo.png"
              alt="Portrait of Alex Morgan"
              className="aspect-[4/5] w-full rounded-2xl"
              style={{ objectFit: "cover", objectPosition: "top" }}
            />
          </div>
          <div className="absolute -bottom-6 -left-4 flex items-center gap-3 rounded-xl border border-line bg-background p-4 shadow-xl shadow-navy/10 sm:-left-10">
            <span className="flex size-11 items-center justify-center rounded-lg bg-sky text-paper">
              <Sparkles className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-heading text-lg font-bold leading-tight">
                +40% avg.
              </p>
              <p className="text-xs text-muted">
                conversion uplift for clients
              </p>
            </div>
          </div>
          <div className="absolute -right-3 top-6 rounded-xl bg-navy px-4 py-3 text-paper shadow-xl sm:-right-6">
            <p className="text-xs text-muted-dark">Response time</p>
            <p className="font-heading font-bold text-sky-light">
              {"< 24 hours"}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

function TechStrip() {
  return (
    <section
      aria-label="Tech stack"
      className="border-y border-line bg-soft py-8"
    >
      <Container className="flex flex-col items-center gap-5 md:flex-row md:justify-between">
        <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
          Tools I work with
        </p>
        <ul className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
          {TECH_STACK.map((tech) => (
            <li
              key={tech}
              className="flex items-center gap-2 rounded-full border border-line bg-background px-4 py-2 text-sm font-medium"
            >
              <span
                className="size-1.5 rounded-full bg-sky"
                aria-hidden="true"
              />
              {tech}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function ServicesGrid({ items, dark = true }) {
  return (
    <ul className="grid gap-6 md:grid-cols-3">
      {items.map(({ icon: Icon, title, summary, points }) => (
        <li
          key={title}
          className={`flex flex-col gap-5 rounded-xl border p-8 transition ${
            dark
              ? "border-line-dark bg-navy-2 hover:border-sky-light"
              : "border-line bg-background hover:border-sky"
          }`}
        >
          <span
            className={`flex size-12 items-center justify-center rounded-lg ${
              dark ? "bg-line-dark text-sky-light" : "bg-soft text-sky"
            }`}
          >
            <Icon className="size-6" aria-hidden="true" />
          </span>
          <h3 className={`text-xl font-bold ${dark ? "text-paper" : ""}`}>
            {title}
          </h3>
          <p
            className={`leading-relaxed ${dark ? "text-muted-dark" : "text-muted"}`}
          >
            {summary}
          </p>
          <ul className="flex flex-col gap-2 pt-1">
            {points.map((p) => (
              <li
                key={p}
                className={`flex items-center gap-2 text-sm ${dark ? "text-paper" : ""}`}
              >
                <Check
                  className={`size-4 ${dark ? "text-sky-light" : "text-sky"}`}
                  aria-hidden="true"
                />
                {p}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

export function ProcessSteps({ dark = false }) {
  return (
    <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {PROCESS.map(({ step, icon: Icon, title, text }) => (
        <li
          key={step}
          className={`flex flex-col gap-4 rounded-xl border p-6 ${
            dark ? "border-line-dark bg-navy-2" : "border-line bg-background"
          }`}
        >
          <div className="flex items-center justify-between">
            <span
              className={`font-heading text-4xl font-extrabold ${dark ? "text-sky-light" : "text-sky"}`}
            >
              {step}
            </span>
            <Icon
              className={`size-5 ${dark ? "text-muted-dark" : "text-muted"}`}
              aria-hidden="true"
            />
          </div>
          <h3 className={`text-lg font-bold ${dark ? "text-paper" : ""}`}>
            {title}
          </h3>
          <p
            className={`text-sm leading-relaxed ${dark ? "text-muted-dark" : "text-muted"}`}
          >
            {text}
          </p>
        </li>
      ))}
    </ol>
  );
}

function Comparison() {
  const cards = [
    {
      title: "Modern tooling",
      text: "I use the latest frameworks, AI-assisted workflows, and automated testing to move fast without breaking things.",
      points: [
        "React, Next.js & edge deployments",
        "Automated tests & CI pipelines",
        "AI-assisted prototyping",
      ],
      dark: false,
    },
    {
      title: "Human judgment",
      text: "Tools are only as good as the decisions behind them. Every pixel and every line of code is reviewed with care.",
      points: [
        "Thoughtful UX decisions",
        "Clear, honest communication",
        "Long-term maintainability",
      ],
      dark: true,
    },
  ];
  return (
    <Section tone="light">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow="The approach"
          align="center"
          title={
            <>
              Modern tools. <Accent>Human judgment.</Accent>
            </>
          }
          description="Speed and craft don't have to be a trade-off. Here's how I balance both on every project."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {cards.map((c) => (
            <article
              key={c.title}
              className={`flex flex-col gap-5 rounded-2xl border p-8 md:p-10 ${
                c.dark
                  ? "border-line-dark bg-navy text-paper"
                  : "border-line bg-soft"
              }`}
            >
              <span className={c.dark ? "text-sky-light" : "text-sky"}>
                {c.dark ? (
                  <UserRound className="size-7" aria-hidden="true" />
                ) : (
                  <Sparkles className="size-7" aria-hidden="true" />
                )}
              </span>
              <h3 className="text-2xl font-bold">{c.title}</h3>
              <p
                className={`leading-relaxed ${c.dark ? "text-muted-dark" : "text-muted"}`}
              >
                {c.text}
              </p>
              <ul className="flex flex-col gap-3">
                {c.points.map((p) => (
                  <li
                    key={p}
                    className="flex items-center gap-3 text-sm font-medium"
                  >
                    <Check
                      className={`size-4 ${c.dark ? "text-sky-light" : "text-sky"}`}
                      aria-hidden="true"
                    />
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function ContactCta() {
  return (
    <Section tone="light">
      <Container className="grid gap-12 lg:grid-cols-2">
        <div className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="Contact"
            title={
              <>
                {"Let's build something "}
                <Accent>amazing.</Accent>
              </>
            }
            description="Have a project in mind or just want to say hi? Drop a message and I'll respond within one business day."
          />
          <ul className="flex flex-col gap-4">
            <li className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-lg bg-soft text-sky">
                <Mail className="size-4" aria-hidden="true" />
              </span>
              <a
                href={`mailto:${CONTACT.email}`}
                className="font-medium hover:text-sky"
              >
                {CONTACT.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-lg bg-soft text-sky">
                <MapPin className="size-4" aria-hidden="true" />
              </span>
              <span className="font-medium">{CONTACT.location}</span>
            </li>
          </ul>
        </div>
        <div className="rounded-2xl bg-soft p-2">
          <ContactForm />
        </div>
      </Container>
    </Section>
  );
}

export default function HomePage({ onNavigate }) {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <Hero onNavigate={onNavigate} />
      <TechStrip />

      <Section tone="dark">
        <Container className="flex flex-col gap-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              dark
              eyebrow="What I do"
              title={
                <>
                  Good ideas deserve <Accent dark>great execution.</Accent>
                </>
              }
              description="End-to-end capabilities to take your product from napkin sketch to production."
            />
            <OutlineButton dark onClick={() => onNavigate("services")}>
              All services <ArrowRight className="size-4" aria-hidden="true" />
            </OutlineButton>
          </div>
          <ServicesGrid items={SERVICES} />
        </Container>
      </Section>

      <Section tone="light">
        <Container className="flex flex-col gap-12">
          <SectionHeading
            eyebrow="Process"
            title={
              <>
                How I <Accent>work</Accent>
              </>
            }
            description="A simple, transparent process so you always know what's happening and what comes next."
          />
          <ProcessSteps />
        </Container>
      </Section>

      <Section tone="dark">
        <Container className="flex flex-col gap-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              dark
              eyebrow="Featured work"
              title={
                <>
                  Ideas, <Accent dark>made real.</Accent>
                </>
              }
              description="A selection of recent products I've designed and engineered."
            />
            <OutlineButton dark onClick={() => onNavigate("projects")}>
              View all projects{" "}
              <ArrowRight className="size-4" aria-hidden="true" />
            </OutlineButton>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.slice(0, 3).map((p) => (
              <ProjectCard key={p.id} project={p} onOpen={setSelected} />
            ))}
          </div>
        </Container>
      </Section>

      <Comparison />
      <Testimonials />
      <ContactCta />

      <ProjectModal
        project={selected}
        onClose={() => setSelected(null)}
        onContact={() => {
          setSelected(null);
          onNavigate("contact");
        }}
      />
    </>
  );
}
