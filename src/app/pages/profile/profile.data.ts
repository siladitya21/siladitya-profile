/**
 * Everything personal on the profile page lives here.
 * Edit this file to change the copy — the layout reads from it.
 */

export const PROFILE = {
  name: 'Siladitya Datta',
  firstName: 'Siladitya',
  initials: 'SD',
  role: 'Frontend developer',
  location: 'Siliguri, India',
  headline: 'I build for the web — and teach it.',
  intro:
    'I design and build web applications with Angular, React and Node.js, and I write hands-on tutorials that take developers from first principles to production.',
  photo: 'assets/me.jpg',

  about: [
    'I enjoy the whole journey of a web product: shaping a clean component architecture, wiring it to a solid API, and polishing the details that make an interface feel effortless.',
    'Most of my day-to-day work is in the Angular ecosystem, including SAP Spartacus storefronts, and I build full-stack side projects with React and Express to keep learning. When something takes me a while to figure out, I turn it into a tutorial so the next person gets there faster.'
  ],
  gallery: [
    { src: 'assets/me-river.jpg', alt: 'Siladitya by a river' },
    { src: 'assets/me-mural.jpg', alt: 'Siladitya in front of a mural' },
    { src: 'assets/me-pandal.jpg', alt: 'Siladitya at a Durga Puja pandal' },
    { src: 'assets/me-puja.jpg', alt: 'Siladitya during Puja celebrations' }
  ],

  skills: [
    { group: 'Frontend', items: ['Angular', 'TypeScript', 'Signals & RxJS', 'React', 'PrimeNG', 'HTML & CSS'] },
    { group: 'Commerce & data', items: ['SAP Spartacus', 'SAP Commerce (OCC)', 'GraphQL & Apollo', 'NgRx'] },
    { group: 'Backend & tooling', items: ['Node.js', 'Express', 'REST APIs', 'Vite', 'Vitest', 'Git'] }
  ],

  projects: [
    {
      title: 'Pulse HR',
      icon: 'pi pi-users',
      summary: 'An HR suite covering employees, attendance, leave, payroll and payslips, hiring pipelines, goals and reviews, learning, assets, expenses and help-desk tickets.',
      stack: ['React', 'TypeScript', 'Node.js', 'Express']
    },
    {
      title: 'Movie Booking',
      icon: 'pi pi-ticket',
      summary: 'Browse movies, pick a show and book seats, with an admin console for managing movies, theatres and showtimes.',
      stack: ['React', 'TypeScript', 'Node.js', 'Express']
    },
    {
      title: 'Task Manager',
      icon: 'pi pi-check-square',
      summary: 'Projects and tasks with authentication, full CRUD and a dashboard of stats, backed by its own REST API.',
      stack: ['React', 'TypeScript', 'Node.js', 'Express']
    },
    {
      title: 'Phonebook',
      icon: 'pi pi-address-book',
      summary: 'A personal contacts app with sign-in, a dashboard and searchable contact management.',
      stack: ['React', 'TypeScript', 'Node.js', 'Express']
    }
  ],

  /**
   * Contact links. Items with an empty `href` are hidden.
   * TODO: fill these in — e.g. 'mailto:you@example.com', 'https://github.com/you'.
   */
  contacts: [
    { label: 'Email', icon: 'pi pi-envelope', href: '' },
    { label: 'GitHub', icon: 'pi pi-github', href: '' },
    { label: 'LinkedIn', icon: 'pi pi-linkedin', href: '' }
  ]
};
