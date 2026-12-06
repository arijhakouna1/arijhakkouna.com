// Challenges page + case stories. Source: CONTENT.md › Challenges. Verbatim.

export type ChallengeSlug = 'migration' | 'storage' | 'release' | 'appliance' | 'network';

export interface Challenge {
  slug: ChallengeSlug;
  number: string;
  theme: string;
  title: string;
  badge: string;
  summary: { problem: string; fix: string; result: string };
  problem: string;
  whatIDid: string[];
  fix?: string[]; // network only
  result: string;
  stack: string[];
}

export const challengesPage = {
  kicker: 'real problems, real fixes',
  title: 'Proof of work',
  intro: 'Five problems I solved, from first symptom to lasting fix. The diagrams are simplified: no real company data.',
  diagramCaption: 'Simplified diagram · no real company data',
  labels: {
    problem: 'Problem',
    whatIDid: 'What I did',
    fix: 'Fix',
    result: 'Result',
    resultHandwritten: 'result',
    stack: 'Stack',
    cta: 'A challenge like this? Let\'s talk',
    previous: '← Previous',
    next: 'Next challenge →',
    pathPrefix: '~/challenges/',
    close: '✕',
  },
  changelog: {
    number: '02.6',
    kicker: 'more from my changelog',
    items: [
      {
        title: 'Stepping up',
        text: "From about 70% of the team's workload to the whole DevOps scope, with an interim Product Owner role and management's goals exceeded.",
      },
      {
        title: "Building the team's memory",
        text: 'Infrastructure documentation from scratch, an access process, clear ways of working with other teams.',
      },
      {
        title: 'Release admin on autopilot',
        text: 'Jira tasks automated with Python and REST APIs, plus jobs that fix recurring issues on their own.',
      },
    ],
  },
} as const;

export const challenges: Challenge[] = [
  {
    slug: 'migration',
    number: '01',
    theme: 'Migration',
    title: 'A solo migration, without stopping anything',
    badge: '14 services · 12 days · 1 day of reduced access',
    summary: { problem: '14 services to move', fix: '4 VMs, parallel run, DNS switch', result: 'no data lost' },
    problem:
      '14 services (9 open-source tools and 5 custom internal services) had to move to a new hosted infrastructure, without losing data or blocking the team.',
    whatIDid: [
      'Split the services across 4 VMs by resource needs, so one problem never takes everything down.',
      'Ran the old and new infrastructures side by side, under temporary FQDNs.',
      'Moved the data on an encrypted, hash-checked disk, then synced the changes with rsync.',
      'Redeployed and restored every service in 12 days, fixing conflicts along the way.',
      'Switched DNS service by service, outside working hours, from least to most critical.',
      'Retested every service on both sides.',
    ],
    result:
      'Everything on the new infrastructure, no data lost. Only one working day of reduced access, while Nginx, Keycloak, LDAP and their certificates were switched.',
    stack: ['Linux (Debian)', 'Docker Compose', 'Nginx', 'Keycloak', 'OpenLDAP', 'Jenkins', 'GitLab', 'SonarQube', 'Nexus', 'Wiki.js', 'rsync', 'DNS'],
  },
  {
    slug: 'storage',
    number: '02',
    theme: 'Production storage',
    title: 'Production storage, saved without breaking anything',
    badge: '1.3 TB freed',
    summary: { problem: '2 disks almost full', fix: 'a safe clean-up per source', result: '1.3 TB freed' },
    problem: 'A manual disk check showed a production server close to full, with the Nexus disk almost saturated too.',
    whatIDid: [
      'Scanned the volumes with a Bash script running ncdu, and found three sources.',
      'Docker: a dry run checks each layer against existing images. Orphans are deleted only after a human check.',
      'Jenkins: a cron job removes large, unused workspaces.',
      "Nexus: with my manager's approval, a Python script run by a Jenkins cron job lists the artifacts past their expiry date, deletes them, then runs the Nexus cleanup tasks to free the space for good.",
      'Configured threshold alerts. When one fires, the scan is run by hand before any action.',
    ],
    result: '1.3 TB freed on two disks, and nothing broken.',
    stack: ['Linux (Debian)', 'Docker', 'Bash', 'Python', 'ncdu', 'cron', 'Jenkins', 'Nexus'],
  },
  {
    slug: 'release',
    number: '03',
    theme: 'Release automation',
    title: 'From Git tag to delivery inbox, almost fully automated',
    badge: '2 jobs · 1 QA check',
    summary: { problem: 'Painful releases', fix: '2 Jenkins jobs', result: "only QA's check stays manual" },
    problem:
      "A release process existed, but it was far from optimal and caused many problems across the product's microservices.",
    whatIDid: [
      'Rebuilt the process into two Jenkins jobs, with Bash and Python scripts, that the QA team runs on its own.',
      "Job A releases each microservice (version, Git tag, build, push to Nexus), builds the delivery packages for Nexus and Nextcloud, generates the release note on Git, then deploys the packages to the dev environment set in the job parameters, through the product's APIs.",
      "After QA's acceptance testing, job B builds the reports and the final release note package, emails the Delivery team with the shared links, and updates the Jira tickets' status to Released.",
      'Ongoing support, with the jobs adapted whenever QA needs it.',
    ],
    result: "Almost fully automated releases: the only manual step left is QA's acceptance testing.",
    stack: ['Jenkins', 'GitLab', 'Nexus', 'Nextcloud', 'Bash', 'Python', 'REST APIs', 'Jira'],
  },
  {
    slug: 'appliance',
    number: '04',
    theme: 'Virtual appliance',
    title: 'A product appliance that builds itself',
    badge: 'auto-built',
    summary: { problem: 'No shared reference', fix: 'guide + Jenkins job', result: 'one OVA per version' },
    problem:
      'Every major version needed a ready-to-use virtual appliance, but the Delivery, DevOps and Product teams had no shared reference for what it should contain, so requirements kept getting lost between teams.',
    whatIDid: [
      'Wrote an installation guide that became the single source of truth for the Delivery, DevOps and Product teams.',
      'Built a custom Vagrant box: Debian with the latest updates and the Vagrant SSH key.',
      'A Jenkins job, run with its parameters for each major version, creates the VM with Vagrant, installs Ansible, runs the playbook, then removes Ansible.',
      'It exports the appliance as an OVA adapted for VMware ESXi, and pushes it to Nexus.',
      'An internal Terraform job can then pull the OVA from Nexus and create the VM on VMware ESXi.',
      'Guide and playbook kept in sync at every version.',
    ],
    result:
      'A ready-to-use appliance for each major version, with the product base and its dependencies already installed, and three teams finally aligned on what goes in it.',
    stack: ['Jenkins', 'Vagrant', 'VirtualBox', 'Ansible', 'Debian', 'VMware ESXi', 'Nexus', 'Terraform', 'Bash', 'Python'],
  },
  {
    slug: 'network',
    number: '05',
    theme: 'Network',
    title: 'An unstable office network, fixed',
    badge: '2 causes found',
    summary: { problem: 'Unusable Wi-Fi', fix: '2 causes found and fixed', result: 'stable network, VPN back' },
    problem: 'Wi-Fi was close to unusable for most of the team, cable was only slightly better, and the VPN suffered with it.',
    whatIDid: [
      'Tested every part of the network, from the ISP boxes to the team switches, with Bash scripts run from different points.',
      'Found weak cables and switches, and removed them, even though they were not the root cause.',
      "Found the two real causes: the 5G boxes' Wi-Fi interfering with the office access points, and congestion on the LAN between the users' PCs and the production and dev servers. The production server also hosts the VPN.",
    ],
    fix: [
      'Wi-Fi switched off on the 5G boxes, which now work over Ethernet only',
      'QoS on pfSense to put VPN traffic first and cap WAN downloads',
      'good habits shared with the team',
      'everything documented in a written report.',
    ],
    result: 'A stable connection, and the VPN working normally again.',
    stack: ['pfSense', 'QoS', 'Bash', 'network monitoring', 'Wi-Fi'],
  },
];
