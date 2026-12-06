// Experience page texts. Source: CONTENT.md › Experience `/experience`. Verbatim.
import type { ChallengeSlug } from './challenges';

export interface ExperienceItem {
  text: string;
  story?: ChallengeSlug; // link "→ story" opens this challenge
}

export const experience = {
  kicker: 'real work, told honestly',
  title: 'My changelog',
  // "**Digitalberry** · Tunis · a software vendor with a microservices product · Feb 2023 – Oct 2026"
  company: 'Digitalberry',
  companyRest: ' · Tunis · a software vendor with a microservices product · Feb 2023 – Oct 2026',
  storyLink: '→ story',
  versions: [
    {
      version: 'v3',
      role: 'DevOps Consultant',
      period: 'Jul 2025 – Oct 2026',
      keptTag: '↺ all v2 responsibilities kept',
      newTag: '＋ New in v3',
      items: [
        { text: 'Whole DevOps scope from March 2026: CI/CD, infrastructure, R&D support, migration' },
        { text: 'Migration of 14 services to a hosted infrastructure', story: 'migration' },
        { text: 'CI/CD audit and upgrade roadmap' },
        { text: 'Office network diagnosed and fixed', story: 'network' },
        { text: 'Microsoft 365 and Entra ID administration, MFA enforced' },
        { text: 'VPN tunnel investigations on AWS EC2' },
      ] as ExperienceItem[],
    },
    {
      version: 'v2',
      role: 'Junior DevOps Engineer',
      period: 'Jul 2023 – Jul 2025',
      items: [
        { text: 'CI/CD v2 in production: a new pipeline architecture, far easier to maintain' },
        { text: 'Release chain, almost fully automated', story: 'release' },
        { text: 'Jenkins, Ansible, Terraform, GitLab and its administration' },
        { text: 'R&D services integrated into the infrastructure' },
        { text: 'Linux and VMware ESXi servers: incidents and storage', story: 'storage' },
        { text: 'Product virtual appliance with Vagrant and Ansible', story: 'appliance' },
        { text: 'Jira automation with Python and REST APIs' },
        { text: 'Infrastructure documentation written from scratch' },
        { text: 'Apr – Jul 2025: Product Owner for the DevOps scope (sprints, tickets, Jira KPIs)' },
      ] as ExperienceItem[],
    },
    {
      version: 'v1',
      role: 'DevOps Intern',
      period: 'Feb – Jun 2023',
      items: [
        { text: 'Jenkins pipelines moved to declarative syntax' },
        { text: 'Logic moved to portable Bash scripts, independent from Jenkins' },
      ] as ExperienceItem[],
    },
  ],
} as const;
