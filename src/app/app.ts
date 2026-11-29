import { Component, OnInit, computed, signal } from '@angular/core';
import { ChapterCardComponent } from './components/chapter-card/chapter-card.component';
import { CourseHeroComponent } from './components/course-hero/course-hero.component';
import { SiteHeaderComponent } from './components/site-header/site-header.component';
import { ChapterNavigationComponent } from './components/chapter-navigation/chapter-navigation.component';
import { Chapter } from './models/chapter.model';

@Component({
  selector: 'app-root',
  imports: [SiteHeaderComponent, ChapterNavigationComponent, CourseHeroComponent, ChapterCardComponent],
  templateUrl: './app.html'
})
export class App implements OnInit {
  protected readonly search = signal('');
  protected readonly chapters = signal<Chapter[]>([]);
  protected readonly menuOpen = signal(false);
  protected readonly tutorial = signal<'angular' | 'node'>('angular');
  protected readonly course = computed(() => this.tutorial() === 'node' ? {
    name: 'Node.js', eyebrow: 'Node.js essentials', description: 'A concise, hands-on introduction to building a small HTTP server with Node.js.'
  } : {
    name: 'Angular', eyebrow: 'Modern Angular syllabus', description: 'A practical field guide for building confident, maintainable Angular applications.'
  });
  protected readonly filteredChapters = computed(() => {
    const query = this.search().trim().toLowerCase();
    return this.chapters().filter(chapter => !query ||
      [chapter.title, chapter.description, chapter.tag, ...chapter.topics].join(' ').toLowerCase().includes(query));
  });

  private readonly chapterMeta: Record<'angular' | 'node', Omit<Chapter, 'id' | 'number' | 'content'>[]> = {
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
    ]
  };

  async ngOnInit(): Promise<void> {
    await this.loadChapters();
  }

  protected async selectTutorial(value: string): Promise<void> {
    if (value !== 'angular' && value !== 'node') return;
    this.tutorial.set(value);
    this.search.set('');
    await this.loadChapters();
  }

  private async loadChapters(): Promise<void> {
    const selectedTutorial = this.tutorial();
    const metadata = this.chapterMeta[selectedTutorial];
    try {
      const page = selectedTutorial === 'node' ? 'node-tutorial.html' : 'angular-tutorial.html';
      const response = await fetch(`/${page}`);
      if (!response.ok) throw new Error('Tutorial content could not be loaded.');
      const html = await response.text();
      const document = new DOMParser().parseFromString(html, 'text/html');
      const articles = Array.from(document.querySelectorAll<HTMLElement>('article.chapter'));

      const chapters = articles.map((article, index) => {
        const content = article.querySelector<HTMLElement>('.chapter-content');
        const id = article.id || `chapter-${String(index + 1).padStart(2, '0')}`;
        const lessonContent = content?.cloneNode(true) as HTMLElement | undefined;
        lessonContent?.querySelectorAll('.chapter-top, .chapter-desc, .topics > span').forEach(element => element.remove());
        return {
          id,
          number: String(index + 1).padStart(2, '0'),
          content: lessonContent?.innerHTML || '',
          ...metadata[index]
        };
      }).filter(chapter => chapter.title);
      this.chapters.set(chapters);
    } catch {
      this.chapters.set(metadata.map((meta, index) => ({
        id: `${selectedTutorial}-chapter-${String(index + 1).padStart(2, '0')}`,
        number: String(index + 1).padStart(2, '0'),
        content: '<p>The chapter content could not be loaded.</p>',
        ...meta
      })));
    }
  }

  protected scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    this.menuOpen.set(false);
  }
}
