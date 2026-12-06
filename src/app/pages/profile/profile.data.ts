/**
 * Everything personal on the profile page lives here.
 * Edit this file to change the copy — the layout reads from it.
 */

export const PROFILE = {
  name: 'Siladitya Datta',
  firstName: 'Siladitya',
  initials: 'SD',
  role: 'Software developer',
  location: 'Siliguri, West Bengal',
  headline: 'I build colourful, functional things for the web.',
  intro:
    'Frontend developer with 6+ years of building Angular apps for production SaaS products — plus the Node.js APIs behind them, and free tutorials for anyone learning the same path.',
  availability: 'Open to full-time roles, freelance projects & mentoring',
  photo: 'assets/me.jpg',
  yearsExperience: '6+',

  about: [
    "Recently that's meant an AI-assisted construction estimating platform, a logistics & delivery suite, an e-commerce reporting dashboard and a Flutter learning app, plus the Node.js APIs behind them. I care about clean code and interfaces people actually enjoy using.",
    "I'm from Siliguri, at the foot of the North Bengal hills. Off the keyboard I'm usually out riding my TVS Apache 200 or Royal Enfield Hunter 350, and I like to pass on what I've learned. A candle loses nothing by lighting another."
  ],
  facts: [
    { value: '6+', label: 'Years of experience' },
    { value: '4', label: 'Production products shipped' },
    { value: 'MCA', label: 'Master of Computer Applications' },
    { value: '2', label: 'Bikes in the garage' }
  ],
  journey: [
    { year: 'Now', title: 'Frontend Developer', detail: 'Angular · TypeScript · Node.js' },
    { year: '2020', title: 'MCA', detail: 'Techno India Hooghly' },
    { year: '2017', title: 'M.Sc. Information Science', detail: 'Techno India Hooghly' },
    { year: '2014', title: 'BCA', detail: 'Siliguri Institute of Technology' }
  ],
  gallery: [
    { src: 'assets/me-river.jpg', alt: 'Siladitya by a river in North Bengal' },
    { src: 'assets/me-mural.jpg', alt: 'Siladitya in front of a colourful mural' },
    { src: 'assets/me-pandal.jpg', alt: 'Siladitya at a Durga Puja pandal' },
    { src: 'assets/me-puja.jpg', alt: 'Siladitya during Puja celebrations' }
  ],

  skills: [
    { group: 'Frontend', items: ['Angular', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'React', 'Responsive design'] },
    { group: 'Backend & data', items: ['Node.js', 'Express', 'REST APIs', 'Firebase', 'SQL', 'Python'] },
    { group: 'Mobile & tooling', items: ['Flutter & Dart', 'Git & GitHub', 'Problem solving'] }
  ],

  projects: [
    {
      title: 'Apium Delivery — Logistics Platform',
      icon: 'pi pi-truck',
      summary: 'My longest-running body of work: eight+ apps and services behind a multi-year delivery operation — admin and dispatch consoles, state compliance reporting, and a unified multi-tenant dashboard, each with its own Node.js API.',
      stack: ['Angular', 'React', 'Node.js / Express', 'Firebase', 'Google Maps']
    },
    {
      title: 'AI Construction Takeoff Platform',
      icon: 'pi pi-building',
      summary: 'Builders upload blueprint PDFs; AI detects rooms, doors, fixtures, plumbing and HVAC for review, then trade-by-trade pricing produces exportable takeoff reports. Includes onboarding, project oversight and subscription billing.',
      stack: ['Angular', 'TypeScript', 'AI-assisted detection', 'Billing']
    },
    {
      title: 'Store Performance Reporting Dashboard',
      icon: 'pi pi-chart-line',
      summary: 'An analytics dashboard for e-commerce store operators with authenticated, store-scoped views and sales and operations reporting across locations.',
      stack: ['Angular', 'Chart.js', 'TypeScript']
    },
    {
      title: 'StudySense — Learning Platform',
      icon: 'pi pi-graduation-cap',
      summary: 'A Flutter app with student, learner and parent experiences (progress, chat, subscriptions), plus an Angular admin console for question banks, packages and payments.',
      stack: ['Flutter', 'Dart', 'Angular', 'Tailwind CSS']
    }
  ],

  /** Contact links. Items with an empty `href` are hidden. */
  contacts: [
    { label: 'Email', icon: 'pi pi-envelope', href: 'mailto:siladityadatta@gmail.com' },
    { label: 'LinkedIn', icon: 'pi pi-linkedin', href: 'https://www.linkedin.com/in/siladityadatta21/' },
    { label: 'GitHub', icon: 'pi pi-github', href: 'https://github.com/siladitya21' },
    { label: '+91 70769 77210', icon: 'pi pi-phone', href: 'tel:+917076977210' }
  ]
};
