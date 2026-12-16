export function Container({ className = '', children }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 md:px-8 ${className}`}>{children}</div>
}

export function Section({ tone = 'light', className = '', children, id }) {
  const tones = {
    light: 'bg-background text-foreground',
    soft: 'bg-soft text-foreground',
    dark: 'bg-navy text-paper',
    dark2: 'bg-navy-2 text-paper',
  }
  return (
    <section id={id} className={`py-20 md:py-28 ${tones[tone]} ${className}`}>
      {children}
    </section>
  )
}

export function Eyebrow({ dark = false, children }) {
  return (
    <p
      className={`text-xs font-semibold uppercase tracking-[0.18em] ${dark ? 'text-sky-light' : 'text-sky'}`}
    >
      {children}
    </p>
  )
}

export function Accent({ dark = false, children }) {
  return <span className={dark ? 'text-sky-light' : 'text-sky'}>{children}</span>
}

export function SectionHeading({ eyebrow, title, description, dark = false, align = 'left' }) {
  return (
    <div className={`flex max-w-2xl flex-col gap-4 ${align === 'center' ? 'mx-auto items-center text-center' : ''}`}>
      {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
      <h2 className="text-balance text-3xl font-bold leading-tight md:text-5xl">{title}</h2>
      {description && (
        <p className={`text-pretty leading-relaxed ${dark ? 'text-muted-dark' : 'text-muted'}`}>{description}</p>
      )}
    </div>
  )
}

export function PrimaryButton({ onClick, type = 'button', className = '', children }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-lg bg-sky px-5 py-3 text-sm font-semibold text-paper transition hover:bg-sky-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky ${className}`}
    >
      {children}
    </button>
  )
}

export function OutlineButton({ onClick, dark = false, className = '', children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-lg border px-5 py-3 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky ${
        dark
          ? 'border-line-dark text-paper hover:border-sky-light hover:text-sky-light'
          : 'border-line text-foreground hover:border-sky hover:text-sky'
      } ${className}`}
    >
      {children}
    </button>
  )
}

export function Breadcrumb({ current, onNavigate }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted">
      <ol className="flex items-center gap-2">
        <li>
          <button type="button" onClick={() => onNavigate('home')} className="hover:text-sky">
            Home
          </button>
        </li>
        <li aria-hidden="true">{'>'}</li>
        <li aria-current="page" className="font-medium text-sky">
          {current}
        </li>
      </ol>
    </nav>
  )
}

export function PageBanner({ crumb, title, description, onNavigate, actions }) {
  return (
    <section className="border-b border-line bg-soft py-16 md:py-24">
      <Container className="flex flex-col gap-6">
        <Breadcrumb current={crumb} onNavigate={onNavigate} />
        <h1 className="max-w-3xl text-balance text-4xl font-extrabold leading-tight md:text-6xl">{title}</h1>
        <p className="max-w-2xl text-pretty text-lg leading-relaxed text-muted">{description}</p>
        {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
      </Container>
    </section>
  )
}
