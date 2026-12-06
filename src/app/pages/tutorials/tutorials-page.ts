import { Component, computed, effect, inject, input, signal, untracked } from '@angular/core';
import { Router } from '@angular/router';
import { ChapterCardComponent } from '../../components/chapter-card/chapter-card.component';
import { ChapterNavigationComponent } from '../../components/chapter-navigation/chapter-navigation.component';
import { CourseHeroComponent } from '../../components/course-hero/course-hero.component';
import { SiteHeaderComponent } from '../../components/site-header/site-header.component';
import { CHAPTERS, TUTORIALS, TutorialId, isTutorialId } from '../../data/tutorials.data';
import { Chapter } from '../../models/chapter.model';

@Component({
  selector: 'app-tutorials-page',
  imports: [SiteHeaderComponent, ChapterNavigationComponent, CourseHeroComponent, ChapterCardComponent],
  templateUrl: './tutorials-page.html',
  host: { '(click)': 'interceptHashLinks($event)' }
})
export class TutorialsPage {
  private readonly router = inject(Router);

  /** Bound from the `:topic` route param (e.g. /tutorials/spartacus). */
  readonly topic = input<string>();

  protected readonly search = signal('');
  protected readonly chapters = signal<Chapter[]>([]);
  protected readonly menuOpen = signal(false);
  protected readonly tutorial = computed<TutorialId>(() => {
    const topic = this.topic();
    return isTutorialId(topic) ? topic : 'angular';
  });
  protected readonly course = computed(() => TUTORIALS[this.tutorial()]);
  protected readonly filteredChapters = computed(() => {
    const query = this.search().trim().toLowerCase();
    return this.chapters().filter(chapter => !query ||
      [chapter.title, chapter.description, chapter.tag, ...chapter.topics].join(' ').toLowerCase().includes(query));
  });

  constructor() {
    effect(() => {
      const selected = this.tutorial();
      untracked(() => {
        this.search.set('');
        void this.loadChapters(selected);
      });
    });
  }

  protected selectTutorial(value: string): void {
    if (isTutorialId(value)) void this.router.navigate(['/tutorials', value]);
  }

  private async loadChapters(selectedTutorial: TutorialId): Promise<void> {
    const metadata = CHAPTERS[selectedTutorial];
    try {
      const response = await fetch(`/${selectedTutorial}-tutorial.html`);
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
      // Ignore stale responses if the user switched tutorials mid-request.
      if (selectedTutorial === this.tutorial()) this.chapters.set(chapters);
    } catch {
      if (selectedTutorial !== this.tutorial()) return;
      this.chapters.set(metadata.map((meta, index) => ({
        id: `${selectedTutorial}-chapter-${String(index + 1).padStart(2, '0')}`,
        number: String(index + 1).padStart(2, '0'),
        content: '<p>The chapter content could not be loaded.</p>',
        ...meta
      })));
    }
  }

  /**
   * Lesson HTML contains in-page links like `#chapter-03`. With `<base href="/">`
   * the browser would resolve those to `/#chapter-03` (the profile page), so
   * scroll to the target here instead.
   */
  protected interceptHashLinks(event: MouseEvent): void {
    const link = (event.target as HTMLElement | null)?.closest?.('a[href^="#"]');
    if (!link) return;
    const id = link.getAttribute('href')!.slice(1);
    if (!id) return;
    event.preventDefault();
    this.scrollTo(id);
  }

  protected scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    this.menuOpen.set(false);
  }
}
