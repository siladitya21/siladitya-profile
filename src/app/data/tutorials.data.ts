import { Chapter } from '../models/chapter.model';

export type TutorialId = 'angular' | 'node' | 'spartacus';

export const TUTORIAL_IDS: TutorialId[] = ['angular', 'node', 'spartacus'];

export function isTutorialId(value: unknown): value is TutorialId {
  return typeof value === 'string' && (TUTORIAL_IDS as string[]).includes(value);
}

export interface TutorialMeta {
  name: string;
  eyebrow: string;
  description: string;
  /** Short label for the tutorial header brand */
  brandName: string;
  brandMark: string;
  icon: string;
}

export const TUTORIALS: Record<TutorialId, TutorialMeta> = {
  angular: {
    name: 'Angular',
    eyebrow: 'Modern Angular syllabus',
    description: 'A practical field guide for building confident, maintainable Angular applications.',
    brandName: 'Angular Atlas',
    brandMark: 'A',
    icon: 'pi pi-code'
  },
  node: {
    name: 'Node.js',
    eyebrow: 'Node.js essentials',
    description: 'A concise, hands-on introduction to building a small HTTP server with Node.js.',
    brandName: 'Node.js Guide',
    brandMark: 'N',
    icon: 'pi pi-server'
  },
  spartacus: {
    name: 'Spartacus',
    eyebrow: 'Composable storefront syllabus',
    description: 'A chapter-by-chapter guide to building and extending an SAP Spartacus storefront.',
    brandName: 'Spartacus Guide',
    brandMark: 'S',
    icon: 'pi pi-shopping-cart'
  }
};

export type ChapterMeta = Omit<Chapter, 'id' | 'number' | 'content'>;

export const CHAPTERS: Record<TutorialId, ChapterMeta[]> = {
  angular: [
    { title: 'The Angular mindset', tag: 'Foundation', description: 'Understand Angular, its architecture, and when to use it.', topics: ['Framework vs library', 'Standalone apps', 'Architecture'] },
    { title: 'JavaScript & TypeScript', tag: 'Languages', description: 'Build the language skills that make Angular code readable and safe.', topics: ['Modern JavaScript', 'Types', 'Promises'] },
    { title: 'Set up your first app', tag: 'Getting started', description: 'Create a project, run it locally, and navigate the codebase.', topics: ['Angular CLI', 'Project structure', 'Build'] },
    { title: 'Components', tag: 'UI building', description: 'Compose focused UI pieces with inputs, outputs, and lifecycle APIs.', topics: ['Inputs & outputs', 'Lifecycle', 'Composition'] },
    { title: 'Templates & data binding', tag: 'Rendering', description: 'Learn interpolation, control flow, directives, and template syntax.', topics: ['Control flow', 'Binding', 'Pipes'] },
    { title: 'Services & dependency injection', tag: 'Architecture', description: 'Share application logic and resources without tight coupling.', topics: ['Providers', 'DI', 'Hierarchies'] },
    { title: 'Routing & navigation', tag: 'Navigation', description: 'Build navigable applications with routes, guards, and nested views.', topics: ['Router', 'Lazy loading', 'Guards'] },
    { title: 'Forms & validation', tag: 'User input', description: 'Collect and validate input with reactive and template-driven forms.', topics: ['Reactive forms', 'Validators', 'UX'] },
    { title: 'HTTP & APIs', tag: 'Data', description: 'Connect Angular applications to APIs and handle network state.', topics: ['HttpClient', 'Interceptors', 'Errors'] },
    { title: 'State & signals', tag: 'Reactivity', description: 'Manage reactive state clearly across components and services.', topics: ['Signals', 'Computed', 'RxJS'] },
    { title: 'Testing', tag: 'Quality', description: 'Verify components, services, templates, and application behavior.', topics: ['Unit tests', 'TestBed', 'E2E'] },
    { title: 'Production ready', tag: 'Deployment', description: 'Prepare an application for performance, accessibility, and release.', topics: ['SSR', 'Security', 'CI/CD'] },
    { title: 'GraphQL with Apollo Angular', tag: 'API integration', description: 'Build a typed GraphQL data layer with Apollo Angular, reactive queries, mutations, and normalized caching.', topics: ['GraphQL fundamentals', 'Apollo setup', 'Queries & mutations', 'Caching', 'Code generation'] }
  ],
  node: [
    { title: 'Build your first Node.js HTTP server', tag: 'One-chapter guide', description: 'Learn what Node.js does, run a server, handle a request, and understand the event loop and safe configuration.', topics: ['Node.js runtime', 'npm & modules', 'HTTP server', 'Async I/O', 'Environment variables'] }
  ],
  spartacus: [
    { title: 'What is Spartacus?', tag: 'Orientation', description: 'Understand composable, headless commerce and where Spartacus fits.', topics: ['Composable commerce', 'Headless storefronts', 'SAP Commerce Cloud', 'Why Angular'] },
    { title: 'Your first Spartacus storefront', tag: 'Getting started', description: 'Scaffold a storefront, connect it to a backend, and get it running locally.', topics: ['Schematics', 'spartacus.config.ts', 'Base sites', 'Dev server'] },
    { title: 'Architecture & libraries', tag: 'Architecture', description: 'Learn how Spartacus is organized into feature libraries, state, and facades.', topics: ['Feature libraries', 'NgRx store', 'Facades', 'Lazy loading'] },
    { title: 'CMS-driven pages & components', tag: 'CMS & pages', description: 'Map CMS components to Angular components and build page layouts.', topics: ['Pages & slots', 'CmsComponentData', 'Component mapping', 'Page resolvers'] },
    { title: 'Talking to SAP Commerce Cloud', tag: 'Data layer', description: 'Fetch and normalize commerce data over OCC and GraphQL.', topics: ['OCC endpoints', 'Adapters & converters', 'GraphQL', 'Multi-site & i18n'] },
    { title: 'Cart, checkout & orders', tag: 'Commerce flows', description: 'Implement add-to-cart, checkout steps, and order history.', topics: ['Active cart', 'Checkout steps', 'Payments', 'Order history'] },
    { title: 'Identity, auth & B2B', tag: 'Identity & B2B', description: 'Add authentication, assisted service, and B2B organization features.', topics: ['OAuth / OIDC', 'ASM', 'Organizations', 'Bulk & quick order'] },
    { title: 'Customizing & extending Spartacus', tag: 'Customization', description: 'Override components, theme the storefront, and build your own features.', topics: ['Component overrides', 'Styling & theming', 'Custom feature libs', 'Config & outlets'] },
    { title: 'SSR, performance & deployment', tag: 'Production', description: 'Ship a fast, production-ready storefront with SSR and caching.', topics: ['Angular Universal', 'PWA & caching', 'Testing', 'Release strategy'] }
  ]
};
