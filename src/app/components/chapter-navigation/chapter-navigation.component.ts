import { Component, input, output } from '@angular/core';
import { Chapter } from '../../models/chapter.model';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-chapter-navigation',
  standalone: true,
  imports: [ButtonModule],
  template: `
    <aside class="sidebar" [class.open]="menuOpen()">
      <div class="sidebar-heading"><span>Learning path</span><strong>{{ chapters().length }} chapters</strong></div>
      <nav aria-label="Chapter navigation">
        @for (chapter of chapters(); track chapter.id) {
          <p-button styleClass="nav-link" [label]="chapter.number + '  ' + chapter.title" icon="pi pi-angle-right" [text]="true" (onClick)="navigate.emit(chapter.id)" />
        }
        @if (!chapters().length) { <p class="no-results">No matching chapters</p> }
      </nav>
    </aside>
  `,
})
export class ChapterNavigationComponent {
  readonly chapters = input<Chapter[]>([]);
  readonly menuOpen = input(false);
  readonly navigate = output<string>();
}
