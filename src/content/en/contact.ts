// Contact page + contact form block (Home and /contact). Source: CONTENT.md. Verbatim.

export const contactBlock = {
  number: '06',
  kicker: "let's talk",
  title: "A role, a mission or a project? Let's talk.",
  text: 'Short call, clear written proposal, clean documentation at the end. I reply within 48 hours. My resume and my reference letter are shared on request.',
  sticker: 'low drama, high availability',
  form: {
    name: { label: 'Name', placeholder: 'Your name' },
    email: { label: 'Email', placeholder: 'you@company.com' },
    need: { label: 'What do you need?', placeholder: 'A few lines about your team, your stack and your timing' },
    resume: 'Send me your resume (PDF)',
    reference: 'Send me your reference letter (from my former CTO)',
    note: 'Your details are only used to answer you. Nothing is stored on this site.',
    submit: 'Send my request',
  },
} as const;

export const contactPage = {
  kicker: 'your turn',
  title: "Let's talk",
  intro: 'Tell me about your team, your role or your project. I reply within 48 hours, by email. You can also message me on LinkedIn.',
  cards: [
    { label: 'Email', value: 'hakkounaarij@gmail.com', href: 'mailto:hakkounaarij@gmail.com' },
    { label: 'LinkedIn', value: 'arij-hakkouna', href: 'https://www.linkedin.com/in/arij-hakkouna-75455b1bb' },
    { label: 'GitHub', value: 'arijhakouna1', href: 'https://github.com/arijhakouna1' },
    {
      label: 'Availability',
      value: 'Now · full-time, five days a week · freelance or project · open to relocating anywhere',
      href: null,
    },
  ],
} as const;

// Contact form delivery (Web3Forms). Not shown on the site: used for the email Arij receives.
export const contactDelivery = {
  endpoint: 'https://api.web3forms.com/submit',
  subject: 'New message from arijhakkouna.com',
  fromName: 'arijhakkouna.com',
} as const;
