// Home page texts. Source: CONTENT.md › Home `/`. Verbatim.

export const home = {
  hero: {
    handwritten: "hi, I'm Arij ✦ welcome in",
    eyebrow: 'DevOps engineer in Tunis',
    // "Calm pipelines. Reliable releases." with the highlight under "releases"
    titleLine1: 'Calm pipelines.',
    titleLine2Before: 'Reliable ',
    titleHighlight: 'releases',
    titleLine2After: '.',
    lead: 'I help teams ship faster, with fewer surprises.',
    primary: { label: "Let's work together", href: '/contact' },
    secondary: { label: 'See my experience', href: '/experience' },
    resume: { label: 'Request my resume →', href: '/contact?resume=1' },
    sticker: "that's me!",
    badgePink: 'Pink',
    badgeLine1After: ' outside,',
    badgeGreen: 'Production',
    badgeLine2After: ' inside',
    counters: [
      { value: '3+', label: 'years of DevOps experience' },
      { value: '14', label: 'services migrated' },
      { value: '2', label: 'jobs to ship a whole product' },
      { value: '2', label: 'degrees studied in parallel' },
    ],
  },
  proof: {
    number: '02',
    kicker: 'real work, told honestly',
    title: 'Proof of work',
    link: { label: 'All challenges →', href: '/challenges' },
    slugs: ['migration', 'storage', 'release'] as const,
  },
  pillars: {
    handwritten: 'march → october 2026',
    title: 'One engineer. Four DevOps pillars.',
    text: 'I ran the whole DevOps scope alone, and still found time for two degrees.',
    items: [
      { number: '1', label: 'CI/CD' },
      { number: '2', label: 'Infrastructure' },
      { number: '3', label: 'R&D support' },
      { number: '4', label: 'Migration' },
    ],
  },
  services: {
    number: '01',
    kicker: 'no DevOps on your team? borrow me',
    title: 'What I can do for you',
    link: { label: 'All services and skills →', href: '/services' },
    cards: [
      { title: 'Migration', text: 'new server or cloud, no data lost' },
      { title: 'CI/CD and release automation', text: 'every change shipped automatically' },
      { title: 'Linux and VM administration', text: 'servers kept healthy and stable' },
    ],
  },
  quiz: {
    number: '✦',
    kicker: 'quick check',
    title: 'How calm is your infra?',
    text: 'Five honest questions, thirty seconds. No data is sent anywhere.',
    questions: [
      'Could you rebuild a server from your docs alone?',
      'Have you restored a backup in the last three months?',
      'Does a release go out without manual steps?',
      'Would you know within minutes if a service went down?',
      'Does every account log in with MFA?',
    ],
    yes: 'Yes',
    no: 'Not yet',
    scoreSuffix: ' / 5',
    verdicts: {
      incomplete: 'Answer the five questions.',
      high: 'Low drama, high availability. Nice.', // 5
      mid: 'Solid base, a few gaps worth a look.', // 3–4
      low: "Let's talk: this is exactly what I fix.", // 0–2
    },
    link: { label: 'Talk about it →', href: '#contact' },
  },
} as const;
