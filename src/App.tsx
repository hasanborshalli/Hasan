import { useEffect, useState } from 'react'
import { profile, projects, stack, timeline } from './data'
import type { Project } from './data'

type Theme = 'light' | 'dark'

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    const set = document.documentElement.dataset.theme
    if (set === 'light' || set === 'dark') return set
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch {
      /* storage unavailable, theme still applies for this visit */
    }
    setTheme(next)
  }

  return { theme, toggle }
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-reveal]')
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function useBeirutTime() {
  const fmt = () =>
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Beirut',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date())
  const [time, setTime] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 15000)
    return () => clearInterval(id)
  }, [])
  return time
}

/* ---------- icons ---------- */

const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10" stroke="currentColor" strokeWidth="1.6" />
  </svg>
)

const Sun = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
)

const Moon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z" />
  </svg>
)

/* ---------- sections ---------- */

const navLinks = [
  ['work', 'Work'],
  ['about', 'About'],
  ['stack', 'Stack'],
  ['journey', 'Journey'],
  ['contact', 'Contact'],
] as const

function Nav({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="wrap nav__inner">
        <a href="#top" className="nav__logo" aria-label="Hasan Borshalli, home">
          hasan<span>.</span>borshalli
        </a>
        <nav className="nav__links" aria-label="Sections">
          {navLinks.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <div className="nav__actions">
          <button
            className="icon-btn"
            onClick={onToggle}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun /> : <Moon />}
          </button>
          <a className="btn btn--small" href={profile.resume} target="_blank" rel="noreferrer">
            Résumé
          </a>
          <button
            className="icon-btn nav__menu"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label="Menu"
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}

const artisanCommand = 'php artisan about --only=developer'

const artisanLines: ([string, string] | null | string)[] = [
  'Developer',
  ['Name', 'Hasan Borshalli'],
  ['Role', 'Full-Stack Developer'],
  ['Location', 'Beirut, Lebanon'],
  ['Experience', '2+ years, freelance'],
  null,
  'Stack',
  ['Backend', 'Laravel · Livewire · NestJS'],
  ['Frontend', 'Blade · React · TypeScript'],
  ['Mobile', 'Flutter'],
  ['Database', 'MySQL'],
  null,
  'Status',
]

function Terminal() {
  const total = artisanLines.length + 1
  const [reduced] = useState(prefersReducedMotion)
  const [typed, setTyped] = useState(reduced ? artisanCommand.length : 0)
  const [shown, setShown] = useState(reduced ? total : 0)

  useEffect(() => {
    if (reduced) return
    let i = 0
    let line = 0
    let timer: number
    const typeNext = () => {
      i++
      setTyped(i)
      if (i < artisanCommand.length) timer = window.setTimeout(typeNext, 28 + Math.random() * 40)
      else timer = window.setTimeout(showNext, 320)
    }
    const showNext = () => {
      line++
      setShown(line)
      if (line < total) timer = window.setTimeout(showNext, 55)
    }
    timer = window.setTimeout(typeNext, 600)
    return () => clearTimeout(timer)
  }, [reduced, total])

  const done = typed >= artisanCommand.length

  return (
    <div className="term" role="img" aria-label="Terminal summary: Hasan Borshalli, full-stack developer in Beirut, Laravel and React, available for hire.">
      <div className="term__bar">
        <span className="term__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="term__title">~/hasan — zsh</span>
      </div>
      <div className="term__body" aria-hidden="true">
        <div className="term__cmd">
          <span className="term__prompt">➜</span> <span className="term__path">~</span>{' '}
          {artisanCommand.slice(0, typed)}
          {!done && <span className="caret" />}
        </div>
        {artisanLines.slice(0, shown).map((l, idx) => {
          if (l === null) return <div key={idx} className="term__gap" />
          if (typeof l === 'string')
            return (
              <div key={idx} className="term__heading">
                {l}
              </div>
            )
          return (
            <div key={idx} className="kv">
              <span>{l[0]}</span>
              <i />
              <span className="kv__v">{l[1]}</span>
            </div>
          )
        })}
        {shown >= total && (
          <>
            <div className="kv">
              <span>Open to</span>
              <i />
              <span className="kv__v">
                <b className="ok">FULL-TIME ROLES</b>
              </span>
            </div>
            <div className="term__cmd term__cmd--idle">
              <span className="term__prompt">➜</span> <span className="term__path">~</span>{' '}
              <span className="caret" />
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function Hero() {
  const time = useBeirutTime()
  return (
    <section className="hero" id="top">
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="eyebrow">
            <span className="pulse" aria-hidden="true" /> Available for work · Beirut {time}
          </p>
          <h1 className="hero__name">
            Hasan
            <br />
            Borshalli<span className="accent">.</span>
          </h1>
          <p className="hero__lede">
            Full-stack developer. I build web applications that businesses run on, from
            storefronts to accounting ERPs, mostly with <strong>Laravel</strong> and{' '}
            <strong>Livewire</strong>, and React when the project calls for it.
          </p>
          <div className="hero__cta">
            <a className="btn" href="#work">
              View selected work
            </a>
            <a className="btn btn--ghost" href={profile.resume} download>
              Download CV <span className="mono-sm">.pdf</span>
            </a>
          </div>
        </div>
        <div className="hero__term">
          <Terminal />
        </div>
      </div>

      <div className="wrap">
        <dl className="facts">
          <div>
            <dt>Shipping since</dt>
            <dd>2024</dd>
          </div>
          <div>
            <dt>Core stack</dt>
            <dd>Laravel 12 / 13</dd>
          </div>
          <div>
            <dt>Builds in</dt>
            <dd>English + Arabic (RTL)</dd>
          </div>
          <div>
            <dt>Degree</dt>
            <dd>Comm. & Computer Eng.</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}

function SectionHead({ index, label, title }: { index: string; label: string; title: string }) {
  return (
    <div className="shead" data-reveal>
      <p className="shead__label">
        <span>{index}</span> / {label}
      </p>
      <h2 className="shead__title">{title}</h2>
    </div>
  )
}

function ProjectRow({ p, i }: { p: Project; i: number }) {
  const host = new URL(p.live).hostname.replace(/^www\./, '')
  return (
    <article className="proj" data-reveal>
      <div className="proj__meta">
        <span className="proj__idx">{String(i + 1).padStart(2, '0')}</span>
        <span>{p.year}</span>
        <span>{p.kind}</span>
      </div>

      <a className="proj__shot" href={p.live} target="_blank" rel="noreferrer" aria-label={`Open ${p.title}`}>
        <div className="browser">
          <div className="browser__bar">
            <span className="browser__dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="browser__url">{host}</span>
          </div>
          <img src={p.image} alt={`${p.title} homepage`} loading="lazy" width={1440} height={900} />
        </div>
      </a>

      <div className="proj__body">
        <h3 className="proj__title">{p.title}</h3>
        <p className="proj__summary">{p.summary}</p>
        <ul className="proj__list">
          {p.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <ul className="tags" aria-label="Tech stack">
          {p.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <div className="proj__links">
          <a href={p.live} target="_blank" rel="noreferrer">
            {p.liveLabel ?? 'Live site'} <Arrow />
          </a>
          <a href={p.code} target="_blank" rel="noreferrer">
            Source <Arrow />
          </a>
        </div>
      </div>
    </article>
  )
}

function Work() {
  return (
    <section className="section" id="work">
      <div className="wrap">
        <SectionHead index="01" label="work" title="Selected projects" />
        <p className="section__intro" data-reveal>
          Five projects from my freelance work, all in production for real clients. I was the
          only developer on each one, handling everything from the database schema to deployment.
        </p>
        <div className="projs">
          {projects.map((p, i) => (
            <ProjectRow key={p.slug} p={p} i={i} />
          ))}
        </div>
        <p className="more" data-reveal>
          There's more on{' '}
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub <Arrow />
          </a>
        </p>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="section" id="about">
      <div className="wrap">
        <SectionHead index="02" label="about" title="The short version" />
        <div className="about">
          <figure className="about__photo" data-reveal>
            <img src={profile.photo} alt="Portrait of Hasan Borshalli" loading="lazy" />
            <figcaption>
              <span>Beirut, LB</span>
              <span>33.89° N, 35.50° E</span>
            </figcaption>
          </figure>
          <div className="about__text" data-reveal>
            <p className="about__big">
              I'm Hasan. I studied Communication and Computer Engineering, and since graduating in
              2024 I've been building software that clients run their businesses on.
            </p>
            <p>
              Most of my work is in Laravel. I like that it lets one developer own a product
              end to end: the schema, the business rules, the admin tools and the screens a
              customer actually uses. Livewire is my default for interactive interfaces without
              splitting into two codebases. When a project needs something else, I use React,
              NestJS or Flutter.
            </p>
            <p>
              Freelancing has put me in front of very different problems: an online store, an
              accounting ERP with client and worker portals, an invitation platform, and bilingual
              sites for local businesses. Each came with its own constraints, and working through
              those constraints is the part of the job I enjoy most.
            </p>
            <p>
              I also trained in web security, so I think about XSS, CSRF, SQL injection and
              authorization from the start instead of patching them in later.
            </p>
            <dl className="about__facts">
              <div>
                <dt>Languages</dt>
                <dd>Arabic (native), English (proficient)</dd>
              </div>
              <div>
                <dt>Looking for</dt>
                <dd>Full-time full-stack or back-end roles, remote or Beirut</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}

function Stack() {
  return (
    <section className="section" id="stack">
      <div className="wrap">
        <SectionHead index="03" label="stack" title="Tools I work with" />
        <div className="stack">
          {stack.map((g) => (
            <div key={g.group} className={`stack__card ${g.primary ? 'is-primary' : ''}`} data-reveal>
              <p className="stack__group">
                {g.primary ? '★ ' : '// '}
                {g.group}
              </p>
              <ul>
                {g.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Journey() {
  return (
    <section className="section" id="journey">
      <div className="wrap">
        <SectionHead index="04" label="journey" title="Experience & education" />
        <ol className="timeline">
          {timeline.map((t) => (
            <li key={t.title} className="tl" data-reveal>
              <span className="tl__when">{t.when}</span>
              <div className="tl__main">
                <h3>
                  {t.title} <span className={`tl__kind tl__kind--${t.kind}`}>{t.kind}</span>
                </h3>
                <p className="tl__where">{t.where}</p>
                {t.body && <p className="tl__body">{t.body}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section className="section contact" id="contact">
      <div className="wrap">
        <SectionHead index="05" label="contact" title="Hiring a full-stack developer?" />
        <div className="contact__box" data-reveal>
          <p className="contact__lede">
            I'm open to full-time roles. The fastest way to reach me is by email, and I usually
            reply within a day.
          </p>
          <div className="contact__email">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <button className="btn btn--ghost btn--small" onClick={copy}>
              {copied ? 'Copied ✓' : 'Copy'}
            </button>
          </div>
          <ul className="contact__links">
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn <Arrow />
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub <Arrow />
              </a>
            </li>
            <li>
              <a href={profile.resume} target="_blank" rel="noreferrer">
                Résumé (PDF) <Arrow />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  const { theme, toggle } = useTheme()
  useReveal()

  return (
    <>
      <a className="skip" href="#work">
        Skip to work
      </a>
      <Nav theme={theme} onToggle={toggle} />
      <main>
        <Hero />
        <Work />
        <About />
        <Stack />
        <Journey />
        <Contact />
      </main>
      <footer className="footer">
        <div className="wrap footer__inner">
          <span>© {new Date().getFullYear()} Hasan Borshalli</span>
          <span>Designed & built by me · React + TypeScript</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  )
}
