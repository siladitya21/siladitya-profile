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
  protected readonly filteredChapters = computed(() => {
    const query = this.search().trim().toLowerCase();
    return this.chapters().filter(chapter => !query ||
      [chapter.title, chapter.description, chapter.tag, ...chapter.topics].join(' ').toLowerCase().includes(query));
  });

  private readonly chapterMeta: Omit<Chapter, 'id' | 'number' | 'content'>[] = [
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
  ];

  async ngOnInit(): Promise<void> {
    try {
      const response = await fetch('/angular-tutorial.html');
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
          ...this.chapterMeta[index]
        };
      });
      this.chapters.set(chapters);
    } catch {
      this.chapters.set(this.chapterMeta.map((meta, index) => ({
        id: `chapter-${String(index + 1).padStart(2, '0')}`,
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
