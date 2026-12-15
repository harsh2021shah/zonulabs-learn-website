import { Routes } from '@angular/router';
import { About } from './pages/about';
import { Contact } from './pages/contact';
import { Home } from './pages/home';
import { NotFound } from './pages/not-found';
import { Privacy } from './pages/privacy';
import { Projects } from './pages/projects';

/** `description` becomes the page's search and social description. */
export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'ZonuLabs Learn | Build products like ours',
    data: {
      description:
        'Learn to plan, build and launch web apps, AI tools, games and community platforms with the people behind ZonuLabs.',
    },
  },
  {
    path: 'projects',
    component: Projects,
    title: 'Projects | ZonuLabs Learn',
    data: { description: 'The ZonuLabs products you can learn from, where each one stands, and what it teaches.' },
  },
  {
    path: 'about',
    component: About,
    title: 'About | ZonuLabs Learn',
    data: { description: 'Meet Harsh Shah and the marketing, automation and web experience behind ZonuLabs Learn.' },
  },
  {
    path: 'contact',
    component: Contact,
    title: 'Contact | ZonuLabs Learn',
    data: { description: 'Ask a question, get support, or ask to join the ZonuLabs community.' },
  },
  {
    path: 'privacy',
    component: Privacy,
    title: 'Privacy | ZonuLabs Learn',
    data: { description: 'What happens to the details you send through this website.' },
  },
  { path: '404', component: NotFound, title: 'Page not found | ZonuLabs Learn', data: { noindex: true } },
  { path: '**', component: NotFound, title: 'Page not found | ZonuLabs Learn', data: { noindex: true } },
];
