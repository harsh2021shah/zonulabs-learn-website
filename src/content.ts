/** Text and lists shown on more than one page, or long enough to keep out of the templates. */

export interface Project {
  name: string;
  status: 'Live' | 'Beta coming soon' | 'In progress';
  summary: string;
  lesson?: string;
  url?: string;
  color: string;
}

export const projects: Project[] = [
  {
    name: 'CVLift',
    status: 'Live',
    summary:
      'Helps job seekers write a resume and cover letter for each job. Paste a job link, choose a template, and AI writes a draft.',
    lesson: 'How to give AI one clear job inside a product, from the input to a finished document.',
    url: 'https://cvlift.me',
    color: '#FFEB80',
  },
  {
    name: 'SocietalPro',
    status: 'Beta coming soon',
    summary:
      'Helps housing societies keep payments, decisions and everyday work on record, so residents can see where things stand.',
    lesson: 'How to turn paperwork that many people depend on into a web app they can all follow.',
    url: 'https://societalpro.com',
    color: '#76FFCE',
  },
  {
    name: 'ZONU!',
    status: 'Beta coming soon',
    summary:
      'A fast, tactical card game for 2 to 8 friends, with private rooms, voice chat, text chat and emoji reactions.',
    lesson: 'How a multiplayer game keeps everyone in a room in step, and what makes it fun with friends.',
    url: 'https://zonu.societalpro.com',
    color: '#D3A7FF',
  },
  {
    name: 'BuildWithout',
    status: 'In progress',
    summary:
      'For people building their own homes in India. It brings self-builders together, shows what each service costs, and ties payments to checked work.',
    lesson: 'How to design a community platform around trust, clear prices and shared knowledge.',
    url: 'https://build.societalpro.com',
    color: '#FF90ED',
  },
  {
    name: 'CrazeeMart',
    status: 'In progress',
    summary: 'Still being built. We will share more when it is ready to try.',
    color: '#85F8F1',
  },
];

export const tools = [
  { name: 'n8n', color: '#FE65E5' },
  { name: 'Zapier', color: '#FF7F54' },
  { name: 'Make', color: '#9F54FF' },
  { name: 'JavaScript', color: '#F5DC00' },
  { name: 'Python', color: '#24CAFF' },
  { name: 'WordPress', color: '#4EE265' },
  { name: 'Shopify', color: '#91C400' },
  { name: 'GoHighLevel', color: '#31D9EC' },
  { name: 'HubSpot', color: '#FFDA7C' },
];

export const faqs = [
  {
    question: 'What is ZonuLabs Learn?',
    answer:
      'It is the learning side of ZonuLabs, a software company. We show you how products like ours are planned, built and launched, so you can make your own.',
  },
  {
    question: 'What kind of products can I learn to build?',
    answer:
      'The same kinds we build: web apps, AI tools, games and community platforms. We also cover the automation and marketing work that helps a product reach people.',
  },
  {
    question: 'Where does the learning happen?',
    answer:
      'On our community platform, which is separate from this website. Use any community button on this site to get there or to ask for access.',
  },
  {
    question: 'Who is behind it?',
    answer:
      'Harsh Shah, who has worked in marketing, automation and website development since 2021. The About page has more on that experience.',
  },
  {
    question: 'How do I get help?',
    answer: 'Send a message from the contact page and choose "Support" as the topic.',
  },
];
