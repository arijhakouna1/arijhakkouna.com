// Services page texts. Source: CONTENT.md › Services `/services`. Verbatim.

export const services = {
  kicker: 'no DevOps on your team? borrow me',
  title: 'Services',
  intro: 'For companies hiring, SMEs, startups and IT service companies. Every offer is quoted after a short call.',
  groups: [
    {
      title: 'Pipelines & automation',
      tools: ['Jenkins', 'GitLab', 'Nexus', 'SonarQube', 'Ansible', 'Nextcloud', 'Python', 'Bash'],
      items: [
        { title: 'CI/CD design and setup', text: 'every change built, tested and deployed' },
        { title: 'Release automation', text: 'releases almost fully automated' },
        { title: 'Task automation', text: 'scripts take over the repetitive work' },
      ],
    },
    {
      title: 'Deployment & infrastructure',
      tools: ['Linux', 'Docker', 'Docker Compose', 'Nginx', 'VMware ESXi', 'VirtualBox', 'Vagrant', 'Terraform', 'Ansible', 'Bash'],
      items: [
        { title: 'Application deployment', text: 'your apps in production, reliably' },
        { title: 'Dockerisation', text: 'the same app, running the same way everywhere' },
        { title: 'Migration', text: 'to a new server or the cloud, with no data lost' },
        { title: 'Linux and VM administration', text: 'servers kept healthy and stable' },
      ],
    },
    {
      title: 'Network & access',
      tools: ['pfSense', 'Keycloak', 'OpenLDAP', 'HashiCorp Vault', 'Microsoft 365', 'Entra ID', 'Bash'],
      items: [
        { title: 'Network troubleshooting', text: 'unstable connections, diagnosed and fixed' },
        { title: 'Access management', text: 'the right people, with the right access' },
        { title: 'Microsoft 365 administration', text: 'accounts, licences and MFA under control' },
      ],
    },
    {
      title: 'Audit & monitoring',
      tools: ['Grafana', 'Uptime Kuma', 'Wiki.js', 'Python', 'Bash'],
      items: [
        { title: 'CI/CD and infrastructure audit', text: 'your risks, then a clear roadmap' },
        { title: 'Monitoring and documentation', text: 'know before your users do' },
      ],
    },
  ],
  ways: {
    number: '01.1',
    kicker: 'ways to work together',
    items: [
      { title: 'Full-time role', text: 'join your team' },
      { title: 'Freelance mission', text: 'a clear scope, a clear result' },
      { title: 'Part-time DevOps', text: 'DevOps without a full-time hire' },
    ],
  },
  skills: {
    number: '01.2',
    kicker: 'skills, rated honestly',
    levels: [
      {
        label: 'Daily use',
        items: ['Linux (Ubuntu, Debian)', 'Bash', 'Docker', 'Docker Compose', 'Jenkins', 'Git', 'GitLab administration', 'Ansible', 'Nexus', 'Uptime Kuma', 'VMware ESXi', 'VirtualBox', 'Vagrant'],
      },
      {
        label: 'Solid',
        items: ['Terraform', 'Python (automation, REST APIs, Selenium)', 'HashiCorp Vault', 'Keycloak', 'OpenLDAP', 'pfSense', "TLS / Let's Encrypt", 'Nginx reverse proxy', 'DNS (BIND)', 'TCP/IP', 'SonarQube', 'Grafana', 'Nextcloud', 'Microsoft 365 / Entra ID'],
      },
      {
        label: 'Basics',
        // Mockup shows "VM creation, network and firewall rules" as one chip.
        items: ['Azure', 'AWS', 'VM creation, network and firewall rules', 'Windows Server (notions)'],
      },
      {
        label: 'Academic',
        items: ['Kubernetes', 'Prometheus', 'PostgreSQL', 'MongoDB', 'Java Spring Boot', 'Microservices', 'Postman', 'Swagger'],
      },
      {
        label: 'Methods and tools',
        items: ['Scrum', 'Jira', 'Wiki.js', 'MkDocs', 'Claude Code', 'Cursor'],
      },
    ],
  },
  process: {
    number: '01.3',
    kicker: 'how we work together',
    steps: [
      { number: '01', title: 'Short call', text: 'your context, your stack, your timing' },
      { number: '02', title: 'Written proposal', text: 'scope, steps and price' },
      { number: '03', title: 'Work and updates', text: 'no surprises' },
      { number: '04', title: 'Docs left behind', text: 'your team carries on without me' },
    ],
  },
} as const;
