// About page texts. Source: CONTENT.md › About `/about`. Verbatim.

export const about = {
  handwritten: 'the human behind the pipelines',
  title: "I didn't choose networks. Networks chose me.",
  intro:
    "Hi, I'm Arij, a DevOps engineer based in Tunis. I got into IT almost by accident, and automation turned it into a passion.",
  chapters: [
    {
      number: '01',
      title: 'The plot twist',
      period: '2020',
      text: "Placed in a systems and networks degree I hadn't chosen. One networking course later, I was hooked.",
    },
    {
      number: '02',
      title: 'Finding DevOps',
      period: '2021 – 2022',
      text: "Automation and virtualisation won me over. I even founded my university's DevOps club to share it.",
      links: [
        { label: 'Instagram ↗', href: 'https://www.instagram.com/devops_isima/' },
        { label: 'Facebook ↗', href: 'https://www.facebook.com/devops.isima' },
      ],
    },
    {
      number: '03',
      title: 'From intern to junior DevOps',
      period: '2023 – 2025',
      text: 'My internship at Digitalberry, a software vendor with a microservices product, rebuilt the CI/CD pipelines. It went to production, and I was hired as a Junior DevOps Engineer. Trusted early with a wide scope, I took on more and more of the team\'s work, and stepped in as DevOps Product Owner on my own initiative in 2025.',
    },
    {
      number: '04',
      title: 'From junior to consultant',
      period: '2025 – 2026',
      text: 'I became DevOps Consultant in July 2025, carrying most of the DevOps workload.',
    },
    {
      number: '05',
      title: 'Main character era',
      period: 'March – October 2026',
      text: "In charge of the whole DevOps scope: CI/CD, infrastructure, R&D support and migration. At the same time, engineering classes on weekends and, until June, digital marketing in the evenings. Today, classes are behind me: I'm 100% focused on DevOps, five days a week.",
    },
  ],
  terminalTeaser: {
    handwritten: 'prefer the command line? me too',
    text: 'Ask my terminal: whoami, skills, challenges, contact…',
    button: '>_ try my terminal',
  },
  howIWork: {
    number: '05.1',
    kicker: 'how I work',
    items: [
      { title: 'Autonomy', text: 'I plan, decide and deliver, without waiting to be asked.' },
      { title: 'Ownership', text: 'I treat the work as if the company were mine.' },
      { title: 'Solution-first under pressure', text: 'When the pressure rises, I keep problems moving forward.' },
      {
        title: 'Multitasking',
        text: 'Alongside a full-time DevOps job: engineering classes on weekends and a bachelor\'s in the evenings, with very good results.',
      },
      { title: 'Knowledge sharing', text: 'I explain, unblock and support my colleagues.' },
    ],
  },
  lookingFor: {
    label: "What I'm looking for ·",
    text: 'A healthy, collaborative team that stays curious, moves fast and values what everyone brings. Open to relocating anywhere.',
  },
  education: {
    number: '05.2',
    kicker: 'education',
    items: [
      { school: 'ESPRIT', degree: 'Engineering degree in software engineering · classes completed', period: 'expected 2027' },
      {
        school: 'ESEN',
        degree: "Bachelor's in e-marketing and digital strategy, one-year accelerated track, evening classes",
        period: 'Oct 2025 – Jun 2026',
      },
      { school: 'ISIMA', degree: "Bachelor's in systems and network engineering", period: '2020 – 2023' },
    ],
    box: {
      handwritten: 'a marketing degree? plot twist, not a detour',
      text: 'Good engineers also need to explain their work. It is why this site and my posts look and sound the way they do. ',
      strong: 'My craft stays DevOps.',
    },
  },
  languages: {
    number: '05.3',
    kicker: 'languages',
    items: [
      { name: 'Arabic', level: 'native' },
      { name: 'French', level: 'B2' },
      { name: 'English', level: 'B2' },
      { name: 'Turkish', level: 'B1' },
      { name: 'German', level: 'A1' },
    ],
  },
} as const;
