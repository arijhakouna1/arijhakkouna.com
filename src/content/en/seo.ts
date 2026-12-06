// SEO titles and meta descriptions. Source: CONTENT.md › SEO. Verbatim.
// Descriptions are drafts: Arij confirms them before launch.
import type { SeoEntry } from '../types';

export const seo = {
  home: {
    title: 'Arij Hakkouna · DevOps Engineer in Tunis · AH Services',
    description:
      'DevOps engineer in Tunis. CI/CD with Jenkins, release automation, Docker, Linux and migrations. Calm pipelines, reliable releases. Available full-time or freelance.',
  },
  services: {
    title: 'DevOps services · CI/CD, migration, Linux · AH Services',
    description:
      'CI/CD design, release automation, Dockerisation, migrations, Linux and VM administration, network troubleshooting and audits. Quoted after a short call.',
  },
  challenges: {
    title: 'Proof of work · DevOps case studies · Arij Hakkouna',
    description:
      'Five real DevOps problems, from first symptom to lasting fix: a 14-service migration, 1.3 TB freed, release automation, a self-building appliance, a network fixed.',
  },
  experience: {
    title: 'Experience · DevOps Engineer at Digitalberry, 2023 – 2026',
    description:
      'From DevOps intern to DevOps consultant at a software vendor with a microservices product: CI/CD, infrastructure, R&D support and migration.',
  },
  labs: {
    title: 'Labs · DevOps and academic projects · Arij Hakkouna',
    description:
      'Personal and academic DevOps projects, always labelled for what they are: this portfolio shipped like production, an AWS EC2 lab and more.',
  },
  about: {
    title: 'About · Arij Hakkouna, DevOps Engineer',
    description:
      'How a networks student became a DevOps engineer in Tunis: the story, how I work, education and languages.',
  },
  contact: {
    title: 'Contact · Hire a DevOps engineer · AH Services',
    description:
      'Tell me about your team, your role or your project. I reply within 48 hours. Resume and reference letter on request.',
  },
} satisfies Record<string, SeoEntry>;

/** `/challenges/<slug>`: title "<case title> · Arij Hakkouna", description = the case Problem sentence. */
export const challengeSeo = (caseTitle: string, problem: string): SeoEntry => ({
  title: `${caseTitle} · Arij Hakkouna`,
  description: problem,
});
