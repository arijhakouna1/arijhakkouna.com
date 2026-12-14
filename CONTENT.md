# CONTENT.md — the only source of text for the site (English, V1)

> Rules: use this text **verbatim**. Do not invent, embellish, or add numbers, skills, clients or testimonials. If something is missing, leave a visible `TODO(Arij)` and ask. Never mention internal machine names, IPs, clients or providers of the former employer. The word "PFE" must never appear.

## Global

- Name: Arij Hakkouna · Brand: AH Services · Role: DevOps Engineer · Location: Tunis, Tunisia
- Email: hakkounaarij@gmail.com · LinkedIn: https://www.linkedin.com/in/arij-hakkouna-75455b1bb · GitHub: https://github.com/arijhakouna1 · Domain: https://arijhakkouna.com
- Announcement bar: "✦ available now · full-time, freelance or per project · let's talk →" (mobile: "✦ available now · let's talk →")
- Navigation, in this order: Services · Challenges · Experience · Labs · About · [EN · FR switch: hidden in V1] · button "Let's talk" (→ /contact). Logo + "Arij Hakkouna / DevOps Engineer" on the left (→ /).
- Site map / stage bar, 6 stages: 01 Services (what I do) · 02 Challenges (what I solved) · 03 Experience (what I did) · 04 Labs (what I build) · 05 About (who am I) · 06 Contact (let's talk)
- "Back to top" button "↑ Back to top" above the slogan band on every page
- Slogan band before the footer: "Pink outside," (#F3A9BD) "Production inside" (#C9E7B3) on forest green #1E3B28
- Footer: light logo · "© 2026 Arij Hakkouna · AH Services · Tunis" · green dot + "all systems calm · in production since 2023" · links Email · LinkedIn · GitHub
- "Next stage" card at the bottom of each inner page, exact texts: Services → "NEXT STAGE · 02" + "Challenges: what I solved" · Challenges → "NEXT STAGE · 03" + "Experience: what I did" · Experience → "NEXT STAGE · 04" + "Labs: what I build" · Labs → "NEXT STAGE · 05" + "About: who am I" · About → "NEXT STAGE · 06" + "Contact: let's talk"
- Logo lock-up: mark + "Arij Hakkouna" + small "DevOps Engineer"; brand lock-up "AH" mark + "SERVICES" (see reference/brand)
- Challenge cards end with "Read more →"
- 404 page: "This page failed the pipeline. Rolling back to home…" + button "Back to home"
- Form success: "✓ Deployed! I'll reply within 48 hours." · Form error: "Something went wrong. Please email me directly at hakkounaarij@gmail.com."

## SEO — title · meta description (descriptions are drafts: Arij confirms before launch)

- `/` — **Arij Hakkouna · DevOps Engineer in Tunis · AH Services** — DevOps engineer in Tunis. CI/CD with Jenkins, release automation, Docker, Linux and migrations. Calm pipelines, reliable releases. Available full-time or freelance.
- `/services` — **DevOps services · CI/CD, migration, Linux · AH Services** — CI/CD design, release automation, Dockerisation, migrations, Linux and VM administration, network troubleshooting and audits. Quoted after a short call.
- `/challenges` — **Proof of work · DevOps case studies · Arij Hakkouna** — Five real DevOps problems, from first symptom to lasting fix: a 14-service migration, 1.3 TB freed, release automation, a self-building appliance, a network fixed.
- `/experience` — **Experience · DevOps Engineer at Digitalberry, 2023 – 2026** — From DevOps intern to DevOps consultant at a software vendor with a microservices product: CI/CD, infrastructure, R&D support and migration.
- `/labs` — **Labs · DevOps and academic projects · Arij Hakkouna** — Personal and academic DevOps projects, always labelled for what they are: this portfolio shipped like production, an AWS EC2 lab and more.
- `/about` — **About · Arij Hakkouna, DevOps Engineer** — How a networks student became a DevOps engineer in Tunis: the story, how I work, education and languages.
- `/contact` — **Contact · Hire a DevOps engineer · AH Services** — Tell me about your team, your role or your project. I reply within 48 hours. Resume and reference letter on request.
- `/challenges/<slug>` — title "<case title> · Arij Hakkouna" — description = the case Problem sentence

## Home `/`

1. Hero — handwritten "hi, I'm Arij ✦ welcome in" · small line inside the H1 "DevOps engineer in Tunis" · big title "Calm pipelines. Reliable releases." (highlight under "releases") · "I help teams ship faster, with fewer surprises." · buttons "Let's work together" (→ /contact), "See my experience" (→ /experience), link "Request my resume →" (→ /contact?resume=1, pre-checks the resume box) · photo in an arch frame with sticker "that's me!" and dark badge "Pink outside, / Production inside" · counters: "3+" years of DevOps experience · "14" services migrated · "2" jobs to ship a whole product · "2" degrees studied in parallel
2. Site map (6 stages)
3. Kicker "02 · real work, told honestly" · H2 "Proof of work" · link "All challenges →" · 3 challenge cards: 01 Migration, 02 Production storage, 03 Release automation (same card component as /challenges, 3 columns desktop)
4. Dark band — handwritten "march → october 2026" · "One engineer. Four DevOps pillars." · "I ran the whole DevOps scope alone, and still found time for two degrees." · pills 1 CI/CD · 2 Infrastructure · 3 R&D support · 4 Migration
5. Kicker "01 · no DevOps on your team? borrow me" · H2 "What I can do for you" · link "All services and skills →" · cards: Migration — new server or cloud, no data lost · CI/CD and release automation — every change shipped automatically · Linux and VM administration — servers kept healthy and stable
6. Quiz — kicker "✦ quick check" · H2 "How calm is your infra?" · "Five honest questions, thirty seconds. No data is sent anywhere." · questions ["Could you rebuild a server from your docs alone?","Have you restored a backup in the last three months?","Does a release go out without manual steps?","Would you know within minutes if a service went down?","Does every account log in with MFA?"] · buttons Yes / Not yet · score "N / 5" · verdict before all answered "Answer the five questions."; 5 → "Low drama, high availability. Nice."; 3–4 → "Solid base, a few gaps worth a look."; 0–2 → "Let's talk: this is exactly what I fix." · link "Talk about it →" (→ #contact)
7. Contact form block

## Contact form block (Home and /contact)

- Kicker "let's talk" · H2 "A role, a mission or a project? Let's talk." · "Short call, clear written proposal, clean documentation at the end. I reply within 48 hours. My resume and my reference letter are shared on request." · email · LinkedIn · GitHub · sticker "low drama, high availability"
- Fields: Name (required, placeholder "Your name") · Email (required, placeholder "you@company.com") · "What do you need?" (required, placeholder "A few lines about your team, your stack and your timing") · checkbox "Send me your resume (PDF)" · checkbox "Send me your reference letter (from my former CTO)" · note "Your details are only used to answer you. Nothing is stored on this site." · button "Send my request"

## Services `/services`

- Kicker "no DevOps on your team? borrow me" · H1 "Services" · "For companies hiring, SMEs, startups and IT service companies. Every offer is quoted after a short call."
- **Pipelines & automation** — tools line: Jenkins · GitLab · Nexus · SonarQube · Ansible · Nextcloud · Python · Bash
  - **CI/CD design and setup** · every change built, tested and deployed
  - **Release automation** · releases almost fully automated
  - **Task automation** · scripts take over the repetitive work
- **Deployment & infrastructure** — tools line: Linux · Docker · Docker Compose · Nginx · VMware ESXi · VirtualBox · Vagrant · Terraform · Ansible · Bash
  - **Application deployment** · your apps in production, reliably
  - **Dockerisation** · the same app, running the same way everywhere
  - **Migration** · to a new server or the cloud, with no data lost
  - **Linux and VM administration** · servers kept healthy and stable
- **Network & access** — tools line: pfSense · Keycloak · OpenLDAP · HashiCorp Vault · Microsoft 365 · Entra ID · Bash
  - **Network troubleshooting** · unstable connections, diagnosed and fixed
  - **Access management** · the right people, with the right access
  - **Microsoft 365 administration** · accounts, licences and MFA under control
- **Audit & monitoring** — tools line: Grafana · Uptime Kuma · Wiki.js · Python · Bash
  - **CI/CD and infrastructure audit** · your risks, then a clear roadmap
  - **Monitoring and documentation** · know before your users do
- 01.1 ways to work together: Full-time role — join your team · Freelance mission — a clear scope, a clear result · Part-time DevOps — DevOps without a full-time hire
- 01.2 skills, rated honestly:
  - Daily use: Linux (Ubuntu, Debian), Bash, Docker, Docker Compose, Jenkins, Git, GitLab administration, Ansible, Nexus, Uptime Kuma, VMware ESXi, VirtualBox, Vagrant
  - Solid: Terraform, Python (automation, REST APIs, Selenium), HashiCorp Vault, Keycloak, OpenLDAP, pfSense, TLS / Let's Encrypt, Nginx reverse proxy, DNS (BIND), TCP/IP, SonarQube, Grafana, Nextcloud, Microsoft 365 / Entra ID
  - Basics: Azure, AWS, VM creation, network and firewall rules, Windows Server (notions)
  - Academic: Kubernetes, Prometheus, PostgreSQL, MongoDB, Java Spring Boot, Microservices, Postman, Swagger
  - Methods and tools: Scrum, Jira, Wiki.js, MkDocs, Claude Code, Cursor
- 01.3 how we work together: 01 Short call — your context, your stack, your timing · 02 Written proposal — scope, steps and price · 03 Work and updates — no surprises · 04 Docs left behind — your team carries on without me

## Challenges `/challenges` + `/challenges/<slug>`

- Kicker "real problems, real fixes" · H1 "Proof of work" · "Five problems I solved, from first symptom to lasting fix. The diagrams are simplified: no real company data."
- Caption under every diagram: "Simplified diagram · no real company data"
- Story layout: number · theme, badge, title, summary pills (Problem → Fix → Result), Problem, What I did, Fix (network only), Result (dark box, handwritten "result"), Stack chips, diagram (full width), CTA "A challenge like this? Let's talk". Window header shows the path "~/challenges/<slug>" and a ✕ button; on /challenges only, buttons "← Previous" and "Next challenge →"

### 01 · Migration — slug `migration`
- Title: A solo migration, without stopping anything
- Badge: 14 services · 12 days · 1 day of reduced access
- Summary pills: Problem "14 services to move" → Fix "4 VMs, parallel run, DNS switch" → Result "no data lost"
- Problem: 14 services (9 open-source tools and 5 custom internal services) had to move to a new hosted infrastructure, without losing data or blocking the team.
- What I did:
  - Split the services across 4 VMs by resource needs, so one problem never takes everything down.
  - Ran the old and new infrastructures side by side, under temporary FQDNs.
  - Moved the data on an encrypted, hash-checked disk, then synced the changes with rsync.
  - Redeployed and restored every service in 12 days, fixing conflicts along the way.
  - Switched DNS service by service, outside working hours, from least to most critical.
  - Retested every service on both sides.
- Result: Everything on the new infrastructure, no data lost. Only one working day of reduced access, while Nginx, Keycloak, LDAP and their certificates were switched.
- Stack: Linux (Debian), Docker Compose, Nginx, Keycloak, OpenLDAP, Jenkins, GitLab, SonarQube, Nexus, Wiki.js, rsync, DNS
- Diagrams: `reference/diagrams/migration-desktop.svg` and `reference/diagrams/migration-mobile.svg`

### 02 · Production storage — slug `storage`
- Title: Production storage, saved without breaking anything
- Badge: 1.3 TB freed
- Summary pills: Problem "2 disks almost full" → Fix "a safe clean-up per source" → Result "1.3 TB freed"
- Problem: A manual disk check showed a production server close to full, with the Nexus disk almost saturated too.
- What I did:
  - Scanned the volumes with a Bash script running ncdu, and found three sources.
  - Docker: a dry run checks each layer against existing images. Orphans are deleted only after a human check.
  - Jenkins: a cron job removes large, unused workspaces.
  - Nexus: with my manager's approval, a Python script run by a Jenkins cron job lists the artifacts past their expiry date, deletes them, then runs the Nexus cleanup tasks to free the space for good.
  - Configured threshold alerts. When one fires, the scan is run by hand before any action.
- Result: 1.3 TB freed on two disks, and nothing broken.
- Stack: Linux (Debian), Docker, Bash, Python, ncdu, cron, Jenkins, Nexus
- Diagrams: `reference/diagrams/storage-desktop.svg` and `reference/diagrams/storage-mobile.svg`

### 03 · Release automation — slug `release`
- Title: From Git tag to delivery inbox, almost fully automated
- Badge: 2 jobs · 1 QA check
- Summary pills: Problem "Painful releases" → Fix "2 Jenkins jobs" → Result "only QA's check stays manual"
- Problem: A release process existed, but it was far from optimal and caused many problems across the product's microservices.
- What I did:
  - Rebuilt the process into two Jenkins jobs, with Bash and Python scripts, that the QA team runs on its own.
  - Job A releases each microservice (version, Git tag, build, push to Nexus), builds the delivery packages for Nexus and Nextcloud, generates the release note on Git, then deploys the packages to the dev environment set in the job parameters, through the product's APIs.
  - After QA's acceptance testing, job B builds the reports and the final release note package, emails the Delivery team with the shared links, and updates the Jira tickets' status to Released.
  - Ongoing support, with the jobs adapted whenever QA needs it.
- Result: Almost fully automated releases: the only manual step left is QA's acceptance testing.
- Stack: Jenkins, GitLab, Nexus, Nextcloud, Bash, Python, REST APIs, Jira
- Diagrams: `reference/diagrams/release-desktop.svg` and `reference/diagrams/release-mobile.svg`

### 04 · Virtual appliance — slug `appliance`
- Title: A product appliance that builds itself
- Badge: auto-built
- Summary pills: Problem "No shared reference" → Fix "guide + Jenkins job" → Result "one OVA per version"
- Problem: Every major version needed a ready-to-use virtual appliance, but the Delivery, DevOps and Product teams had no shared reference for what it should contain, so requirements kept getting lost between teams.
- What I did:
  - Wrote an installation guide that became the single source of truth for the Delivery, DevOps and Product teams.
  - Built a custom Vagrant box: Debian with the latest updates and the Vagrant SSH key.
  - A Jenkins job, run with its parameters for each major version, creates the VM with Vagrant, installs Ansible, runs the playbook, then removes Ansible.
  - It exports the appliance as an OVA adapted for VMware ESXi, and pushes it to Nexus.
  - An internal Terraform job can then pull the OVA from Nexus and create the VM on VMware ESXi.
  - Guide and playbook kept in sync at every version.
- Result: A ready-to-use appliance for each major version, with the product base and its dependencies already installed, and three teams finally aligned on what goes in it.
- Stack: Jenkins, Vagrant, VirtualBox, Ansible, Debian, VMware ESXi, Nexus, Terraform, Bash, Python
- Diagrams: `reference/diagrams/appliance-desktop.svg` and `reference/diagrams/appliance-mobile.svg`

### 05 · Network — slug `network`
- Title: An unstable office network, fixed
- Badge: 2 causes found
- Summary pills: Problem "Unusable Wi-Fi" → Fix "2 causes found and fixed" → Result "stable network, VPN back"
- Problem: Wi-Fi was close to unusable for most of the team, cable was only slightly better, and the VPN suffered with it.
- What I did:
  - Tested every part of the network, from the ISP boxes to the team switches, with Bash scripts run from different points.
  - Found weak cables and switches, and removed them, even though they were not the root cause.
  - Found the two real causes: the 5G boxes' Wi-Fi interfering with the office access points, and congestion on the LAN between the users' PCs and the production and dev servers. The production server also hosts the VPN.
- Fix: Wi-Fi switched off on the 5G boxes, which now work over Ethernet only · QoS on pfSense to put VPN traffic first and cap WAN downloads · good habits shared with the team · everything documented in a written report.
- Result: A stable connection, and the VPN working normally again.
- Stack: pfSense, QoS, Bash, network monitoring, Wi-Fi
- Diagrams: `reference/diagrams/network-desktop.svg` and `reference/diagrams/network-mobile.svg`

- 02.6 more from my changelog: **Stepping up** — From about 70% of the team's workload to the whole DevOps scope, with an interim Product Owner role and management's goals exceeded. · **Building the team's memory** — Infrastructure documentation from scratch, an access process, clear ways of working with other teams. · **Release admin on autopilot** — Jira tasks automated with Python and REST APIs, plus jobs that fix recurring issues on their own.

## Experience `/experience`

- Kicker "real work, told honestly" · H1 "My changelog" · "**Digitalberry** · Tunis · a software vendor with a microservices product · Feb 2023 – Oct 2026"
- **v3 · DevOps Consultant · Jul 2025 – Oct 2026** — tag "↺ all v2 responsibilities kept" then "＋ New in v3"
  - Whole DevOps scope from March 2026: CI/CD, infrastructure, R&D support, migration
  - Migration of 14 services to a hosted infrastructure — link "→ story" opens `migration`
  - CI/CD audit and upgrade roadmap
  - Office network diagnosed and fixed — link "→ story" opens `network`
  - Microsoft 365 and Entra ID administration, MFA enforced
  - VPN tunnel investigations on AWS EC2
- **v2 · Junior DevOps Engineer · Jul 2023 – Jul 2025**
  - CI/CD v2 in production: a new pipeline architecture, far easier to maintain
  - Release chain, almost fully automated — link "→ story" opens `release`
  - Jenkins, Ansible, Terraform, GitLab and its administration
  - R&D services integrated into the infrastructure
  - Linux and VMware ESXi servers: incidents and storage — link "→ story" opens `storage`
  - Product virtual appliance with Vagrant and Ansible — link "→ story" opens `appliance`
  - Jira automation with Python and REST APIs
  - Infrastructure documentation written from scratch
  - Apr – Jul 2025: Product Owner for the DevOps scope (sprints, tickets, Jira KPIs)
- **v1 · DevOps Intern · Feb – Jun 2023**
  - Jenkins pipelines moved to declarative syntax
  - Logic moved to portable Bash scripts, independent from Jenkins

## Labs `/labs`

- Kicker "learning in public" · H1 "What I build" · "Personal and academic projects, always labelled for what they are."
- 04.1 personal projects:
  - badge "live · the site you are reading" — **This portfolio, shipped like production** — "Astro, built and deployed by GitHub Actions to Cloudflare, with HTTPS, security headers and a spam-protected form." — button "See it on GitHub" — block "How this site ships": feature/* (one change per branch) → checks pass → develop (integration · preview) → validated → main (production · auto deploy); chips: protected branches · no direct push to production · secrets in GitHub, never in code · approval before production deploy
  - badge "personal lab" — **A DevOps environment on AWS EC2** — "Nginx, firewall rules, Docker, Jenkins, Nexus, SonarQube, GitLab, Grafana and Prometheus on one instance."
- 04.2 academic projects (no years, repos private):
  - ESPRIT · integration project — **E-learning platform · course module** — CRUD and advanced features. — Java Spring Boot, Angular, REST APIs, Postman, Swagger
  - ESPRIT · integration project — **A complete DevOps chain** — Every stage of a pipeline, to deploy an app built in another course. — CI/CD, Docker, Kubernetes (basics), Prometheus (basics)
  - ESPRIT · integration project — **Microservices application** — MVC services behind an API gateway, each in Docker. — Microservices, Docker, REST
  - ESPRIT · integration project — **InstaFood · recipe recommendation with NLP** — Ingredients in, by text or photo, recipes out, with a “how healthy” score and substitutes. — NLP, AI
  - ISIMA · lab — **Cloud VM lab** — A virtual machine created and configured on Azure. — Azure, Linux

## About `/about`

- Handwritten "the human behind the pipelines" · H1 "I didn't choose networks. Networks chose me." · "Hi, I'm Arij, a DevOps engineer based in Tunis. I got into IT almost by accident, and automation turned it into a passion."
- 01 **The plot twist** (2020) — Placed in a systems and networks degree I hadn't chosen. One networking course later, I was hooked.
- 02 **Finding DevOps** (2021 – 2022) — Automation and virtualisation won me over. I even founded my university's DevOps club to share it.
- 03 **From intern to junior DevOps** (2023 – 2025) — My internship at Digitalberry, a software vendor with a microservices product, rebuilt the CI/CD pipelines. It went to production, and I was hired as a Junior DevOps Engineer. Trusted early with a wide scope, I took on more and more of the team's work, and stepped in as DevOps Product Owner on my own initiative in 2025.
- 04 **From junior to consultant** (2025 – 2026) — I became DevOps Consultant in July 2025, carrying most of the DevOps workload.
- 05 **Main character era** (March – October 2026) — In charge of the whole DevOps scope: CI/CD, infrastructure, R&D support and migration. At the same time, engineering classes on weekends and, until June, digital marketing in the evenings. Today, classes are behind me: I'm 100% focused on DevOps, five days a week.
  - Under chapter 02: two small buttons "Instagram ↗" https://www.instagram.com/devops_isima/ and "Facebook ↗" https://www.facebook.com/devops.isima (new tab, rel="noopener noreferrer")
- Terminal teaser: handwritten "prefer the command line? me too" · "Ask my terminal: whoami, skills, challenges, contact…" · button ">_ try my terminal"
- 05.1 how I work: **Autonomy** — I plan, decide and deliver, without waiting to be asked. · **Ownership** — I treat the work as if the company were mine. · **Solution-first under pressure** — When the pressure rises, I keep problems moving forward. · **Multitasking** — Alongside a full-time DevOps job: engineering classes on weekends and a bachelor's in the evenings, with very good results. · **Knowledge sharing** — I explain, unblock and support my colleagues.
- "What I'm looking for ·" "A healthy, collaborative team that stays curious, moves fast and values what everyone brings. Open to relocating anywhere."
- 05.2 education: **ESPRIT** — Engineering degree in software engineering · classes completed — expected 2027 · **ESEN** — Bachelor's in e-marketing and digital strategy, one-year accelerated track, evening classes — Oct 2025 – Jun 2026 · **ISIMA** — Bachelor's in systems and network engineering — 2020 – 2023
  - box: handwritten "a marketing degree? plot twist, not a detour" · "Good engineers also need to explain their work. It is why this site and my posts look and sound the way they do. **My craft stays DevOps.**"
- 05.3 languages: Arabic · native · French · B2 · English · B2 · Turkish · B1 · German · A1

## Contact `/contact`

- Kicker "your turn" · H1 "Let's talk" · "Tell me about your team, your role or your project. I reply within 48 hours, by email. You can also message me on LinkedIn." · contact form block · info cards:
  - Email: hakkounaarij@gmail.com (mailto:hakkounaarij@gmail.com)
  - LinkedIn: arij-hakkouna (https://www.linkedin.com/in/arij-hakkouna-75455b1bb)
  - GitHub: arijhakouna1 (https://github.com/arijhakouna1)
  - Availability: Now · full-time, five days a week · freelance or project · open to relocating anywhere

## Terminal (prompt `arij@tunis:~$`)

- Welcome: "Welcome ✦ low drama, high availability." / "Tap a command above, or type it below."
- Window title bar: "arij@ah-services: ~" · Tab label: "open my terminal" / "close terminal" · row label "Try a command:" · input placeholder "type help"
- `help`:
```
Available commands:
  whoami       who am I
  experience   my changelog
  skills       what I know, and how well
  stack        my daily tools
  services     what I can do for you
  challenges   what I solved
  languages    how we can talk
  status       am I available?
  contact      how to reach me
  date         time in Tunis
  vibe-check   a little honesty
  clear        clean the screen
```
- `whoami`:
```
Arij Hakkouna · DevOps engineer · Tunis
From intern to DevOps consultant (2023 – 2026).
Pink outside, Production inside.
```
- `experience`:
```
v3  DevOps Consultant      2025 – 2026  · whole DevOps scope from March 2026, migration of 14 services
v2  Junior DevOps Engineer  2023 – 2025  · CI/CD v2, automated release chain, DevOps PO
v1  DevOps Intern           2023         · Jenkins pipelines to declarative + Bash
```
- `skills`:
```
daily use  Linux · Bash · Docker · Docker Compose · Jenkins · Git · GitLab admin · Ansible · Nexus
solid      Terraform · Python · Vault · Keycloak · OpenLDAP · Nginx · DNS · Grafana · Microsoft 365
basics     Azure · AWS · Windows Server
academic   Kubernetes · Prometheus · PostgreSQL · MongoDB
```
- `stack`:
```
jenkins · gitlab · docker-compose · nginx · keycloak · openldap · vault · nexus · sonarqube · grafana · uptime-kuma · wiki.js
```
- `challenges`:
```
→ 14-service migration
→ 1.3 TB freed on a production server
→ almost fully automated release chain
→ self-building appliance
→ unstable network fixed
```
- `services`:
```
Pipelines & automation
Deployment & infrastructure
Network & access
Audit & monitoring
```
- `languages`:
```
arabic (native) · french (B2) · english (B2) · turkish (B1) · german (A1)
```
- `status`:
```
● available · full-time, freelance or per project · remote, Tunisia or relocation
```
- `contact`:
```
email     hakkounaarij@gmail.com
linkedin  linkedin.com/in/arij-hakkouna-75455b1bb
github    github.com/arijhakouna1
```
- `ls`:
```
services  challenges  experience  labs  about  contact
```
- `pwd`:
```
/home/arij/tunis
```
- `sudo hire-arij`:
```
[sudo] permission granted ✓
Great choice. Head to the contact page and say hi.
```
- `rm -rf /`:
```
Nice try. Not on my watch. ✦
```
- `date`: current date and time in Tunis, e.g. "Sunday 6 December 2026 at 00:15 · Tunis time"
- `vibe-check`: "vibe check ✓  " + one random line of: "low drama, high availability ✦" | "I don't do drama. I do rollbacks." | "my backups have backups." | "it's giving… declarative pipelines." | "pink outside, production inside. no cap." | "slay the bugs, not the servers." | "main character energy, sidekick to your developers." | "documented it. you're welcome."
- `clear`: empties the output · `services` adds the link "→ see the Services page" · `challenges` adds "→ read the stories"
- Unknown command: "command not found: <cmd>" / "Try 'help'."