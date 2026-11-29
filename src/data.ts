export const profile = {
  name: 'Hasan Borshalli',
  role: 'Full-Stack Developer',
  location: 'Beirut, Lebanon',
  email: 'hasanborshalli@gmail.com',
  github: 'https://github.com/hasanborshalli',
  linkedin: 'https://www.linkedin.com/in/hasan-borshalli-b98464198/',
  resume: '/Hasan_Borshalli_Resume.pdf',
  photo: '/PROFILE.jpeg',
}

export type Project = {
  slug: string
  title: string
  kind: string
  year: string
  summary: string
  highlights: string[]
  stack: string[]
  live: string
  liveLabel?: string
  code: string
  image: string
}

export const projects: Project[] = [
  {
    slug: 'erp',
    title: 'Abou Saleh General Trading',
    kind: 'ERP & accounting system',
    year: '2026',
    summary:
      'An internal operating system for a real-estate and contracting company. Accounting, invoicing, purchasing, inventory, projects and client relations used to be spread across spreadsheets. Now they run in one application.',
    highlights: [
      'Ledger, financial reports and exports for the accounting team',
      'Arabic-ready PDF invoices generated server-side with DomPDF',
      'Separate client and worker portals, with contract progress tracking',
      'Managed properties: rentals, sales, expenses and payment schedules',
    ],
    stack: ['Laravel 12', 'Blade', 'MySQL', 'DomPDF'],
    live: 'https://www.abousalehgeneraltrading.com/',
    liveLabel: 'Live (private login)',
    code: 'https://github.com/hasanborshalli/AbouSalehERP',
    image: '/projects/erp.jpg',
  },
  {
    slug: 'lacarte',
    title: 'La Carte',
    kind: 'Digital invitation platform',
    year: '2026',
    summary:
      'A product for personalised, interactive event invitations. Each event gets its own private page with music, the couple’s story, maps and a dress code. Guests RSVP from any browser, and hosts see every reply in one dashboard.',
    highlights: [
      'Full English / Arabic localisation with a mirrored RTL layout',
      'Host accounts with RSVP tracking and guest messages',
      'Admin panel for creating and managing client invitations',
    ],
    stack: ['Laravel 13', 'Blade', 'MySQL'],
    live: 'https://www.lacartelb.com/',
    code: 'https://github.com/hasanborshalli/LaCarte',
    image: '/projects/lacarte.jpg',
  },
  {
    slug: 'hayek',
    title: 'Hayek Gaming',
    kind: 'E-commerce store',
    year: '2025',
    summary:
      'An online store for a gaming retailer selling consoles, games, gaming setups, drones and watches. The catalogue is organised by platform so customers can find what fits their console.',
    highlights: [
      'Instant product search with Laravel Scout and Meilisearch',
      'Nested categories per platform: PS5, PS4, Switch, Switch 2, setups',
      'Back office for products, banners and incoming orders',
    ],
    stack: ['Laravel 12', 'Blade', 'MySQL', 'Meilisearch'],
    live: 'https://hayekgaming.com',
    code: 'https://github.com/hasanborshalli/HayekGaming',
    image: '/projects/hayek.jpg',
  },
  {
    slug: 'zeinab',
    title: 'Zeinab Abedallah Photography',
    kind: 'Photographer portfolio & booking',
    year: '2026',
    summary:
      'A calm, image-led site for a newborn and family photographer. Visitors browse sessions and the gallery, then book directly. The owner updates content without touching code.',
    highlights: [
      'Bilingual English / Arabic interface',
      'Admin-managed session categories, gallery, FAQ and client feedback',
      'WhatsApp booking flow tuned for mobile visitors',
    ],
    stack: ['Laravel 13', 'Blade', 'MySQL'],
    live: 'https://www.zeinababedallah.com/',
    code: 'https://github.com/hasanborshalli/ZeinabAbdallah',
    image: '/projects/zeinab.jpg',
  },
  {
    slug: 'abosaleh',
    title: 'Abou Saleh Real Estate',
    kind: 'Company website',
    year: '2025',
    summary:
      'A marketing site for a real-estate and contracting company. It presents the firm’s services and completed projects with a clean, image-first design.',
    highlights: [
      'Single-page app with client-side routing',
      'Page and scroll animations built with Framer Motion',
      'Per-page SEO metadata with React Helmet',
    ],
    stack: ['React', 'TypeScript', 'React Router', 'Framer Motion'],
    live: 'https://www.abousaleh.me/',
    code: 'https://github.com/hasanborshalli/Abo-Saleh',
    image: '/projects/abosaleh.jpg',
  },
]

export const stack: { group: string; items: string[]; primary?: boolean }[] = [
  { group: 'Daily driver', items: ['Laravel', 'Livewire', 'Blade', 'MySQL'], primary: true },
  { group: 'Languages', items: ['PHP', 'TypeScript', 'JavaScript', 'Dart', 'HTML', 'CSS'] },
  { group: 'Frameworks', items: ['Laravel', 'React', 'NestJS', 'Flutter'] },
  { group: 'Data & search', items: ['MySQL', 'Eloquent ORM', 'Meilisearch'] },
  { group: 'Ship & host', items: ['Git / GitHub', 'Vite', 'Composer', 'Hostinger', 'Netlify'] },
  { group: 'Security', items: ['XSS', 'CSRF', 'SQL injection', 'Brute force', 'Access control'] },
]

export type TimelineItem = {
  when: string
  title: string
  where: string
  body?: string
  kind: 'work' | 'edu' | 'cert'
}

export const timeline: TimelineItem[] = [
  {
    when: 'Aug 2024 — now',
    title: 'Full-Stack Developer',
    where: 'Freelance',
    body: 'I design, build and deploy web applications for clients in retail, real estate, events and photography. I handle each project end to end: requirements, database design, back office, front end, hosting and maintenance.',
    kind: 'work',
  },
  {
    when: 'Aug — Oct 2026',
    title: 'Advanced Full-Stack Web Development',
    where: 'YouBee Academy',
    body: 'Advanced Laravel: architecture, performance and larger codebases.',
    kind: 'cert',
  },
  {
    when: 'Jun — Aug 2024',
    title: 'Cybersecurity Fundamentals',
    where: 'YouBee Academy',
    body: 'Reported an access-control vulnerability and was rewarded for it. Finished top 3 in the final assessment.',
    kind: 'cert',
  },
  {
    when: 'Feb — Jul 2024',
    title: 'Full-Stack Web Development',
    where: 'YouBee Academy',
    body: 'Full-stack development with Laravel and React.',
    kind: 'cert',
  },
  {
    when: '2019 — 2024',
    title: 'B.S. Communication & Computer Engineering',
    where: 'Lebanese International University, Beirut',
    body: 'GPA 3.34',
    kind: 'edu',
  },
]
