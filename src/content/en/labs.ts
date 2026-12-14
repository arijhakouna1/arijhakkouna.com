// Labs page texts. Source: CONTENT.md › Labs `/labs`. Verbatim.

export const labs = {
  kicker: 'learning in public',
  title: 'What I build',
  intro: 'Personal and academic projects, always labelled for what they are.',
  personal: {
    number: '04.1',
    kicker: 'personal projects',
    portfolio: {
      badge: 'live · the site you are reading',
      title: 'This portfolio, shipped like production',
      text: 'Astro, built and deployed by GitHub Actions to Cloudflare, with HTTPS, security headers and a spam-protected form.',
      button: { label: 'See it on GitHub', href: 'https://github.com/arijhakouna1/arijhakkouna.com' },
      flowTitle: 'How this site ships',
      flow: [
        { name: 'feature/*', note: 'one change per branch' },
        { name: 'checks pass', note: null },
        { name: 'develop', note: 'integration · preview' },
        { name: 'validated', note: null },
        { name: 'main', note: 'production · auto deploy' },
      ],
      chips: [
        'protected branches',
        'no direct push to production',
        'secrets in GitHub, never in code',
        'approval before production deploy',
      ],
    },
    aws: {
      badge: 'personal lab',
      title: 'A DevOps environment on AWS EC2',
      text: 'Nginx, firewall rules, Docker, Jenkins, Nexus, SonarQube, GitLab, Grafana and Prometheus on one instance.',
    },
  },
  academic: {
    number: '04.2',
    kicker: 'academic projects',
    projects: [
      {
        label: 'ESPRIT · integration project',
        title: 'E-learning platform · course module',
        text: 'CRUD and advanced features.',
        tags: ['Java Spring Boot', 'Angular', 'REST APIs', 'Postman', 'Swagger'],
      },
      {
        label: 'ESPRIT · integration project',
        title: 'A complete DevOps chain',
        text: 'Every stage of a pipeline, to deploy an app built in another course.',
        tags: ['CI/CD', 'Docker', 'Kubernetes (basics)', 'Prometheus (basics)'],
      },
      {
        label: 'ESPRIT · integration project',
        title: 'Microservices application',
        text: 'MVC services behind an API gateway, each in Docker.',
        tags: ['Microservices', 'Docker', 'REST'],
      },
      {
        label: 'ESPRIT · integration project',
        title: 'InstaFood · recipe recommendation with NLP',
        text: 'Ingredients in, by text or photo, recipes out, with a “how healthy” score and substitutes.',
        tags: ['NLP', 'AI'],
      },
      {
        label: 'ISIMA · lab',
        title: 'Cloud VM lab',
        text: 'A virtual machine created and configured on Azure.',
        tags: ['Azure', 'Linux'],
      },
    ],
  },
} as const;
