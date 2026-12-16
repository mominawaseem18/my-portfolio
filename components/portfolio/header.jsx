"use client";

import { useState } from "react";
import { Menu, X, CalendarDays } from "lucide-react";
import { NAV_LINKS } from "./data";
import { Container } from "./ui";

export function Logo({ onClick, dark = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-2"
      aria-label="Alex Morgan — go to home"
    >
      <span className="flex size-9 items-center justify-center rounded-lg bg-sky font-heading text-sm font-extrabold text-paper">
        MW
      </span>
      <span
        className={`font-heading text-lg font-bold ${dark ? "text-paper" : "text-foreground"}`}
      >
        Momna<span className={dark ? "text-sky-light" : "text-sky"}>.</span>
        Waseem
      </span>
    </button>
  );
}

export default function Header({ activePage, onNavigate }) {
  const [open, setOpen] = useState(false);

  const go = (id) => {
    setOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-6">
        <Logo onClick={() => go("home")} />

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const active = activePage === link.id;
              return (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => go(link.id)}
                    aria-current={active ? "page" : undefined}
                    className={`relative py-5 text-sm font-medium transition ${
                      active ? "text-sky" : "text-muted hover:text-foreground"
                    }`}
                  >
                    {link.label}
                    {active && (
                      <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-sky" />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => go("contact")}
            className="hidden items-center gap-2 rounded-lg bg-navy px-4 py-2.5 text-sm font-semibold text-paper transition hover:bg-sky sm:inline-flex"
          >
            <CalendarDays className="size-4" aria-hidden="true" />
            Book a Call
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-10 items-center justify-center rounded-lg border border-line md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Container>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-line bg-background md:hidden"
        >
          <Container className="flex flex-col gap-1 py-4">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => go(link.id)}
                aria-current={activePage === link.id ? "page" : undefined}
                className={`rounded-lg px-3 py-3 text-left text-base font-medium ${
                  activePage === link.id
                    ? "bg-soft text-sky"
                    : "text-foreground hover:bg-soft"
                }`}
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => go("contact")}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-navy px-4 py-3 text-sm font-semibold text-paper"
            >
              <CalendarDays className="size-4" aria-hidden="true" />
              Book a Call
            </button>
          </Container>
        </nav>
      )}
    </header>
  );
}
