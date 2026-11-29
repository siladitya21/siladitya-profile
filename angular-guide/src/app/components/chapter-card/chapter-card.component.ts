import { Component, input, output } from '@angular/core';
import { Chapter } from '../../models/chapter.model';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-chapter-card',
  standalone: true,
  imports: [ButtonModule, CardModule, TagModule],
  template: `
    <p-card styleClass="chapter-card">
    <article class="chapter" [id]="chapter().id">
      <div class="chapter-index">{{ chapter().number }}</div>
      <div class="chapter-main">
        <div class="chapter-heading">
          <div><p-tag class="chapter-tag" [value]="chapter().tag" severity="info" /><h2>{{ chapter().title }}</h2></div>
          <p-button styleClass="chapter-action" icon="pi pi-arrow-up-right" [rounded]="true" [text]="true" (onClick)="focus.emit(chapter().id)" aria-label="Focus chapter" />
        </div>
        <p class="chapter-description">{{ chapter().description }}</p>
        <div class="topic-list">@for (topic of chapter().topics; track topic) { <p-tag [value]="topic" severity="secondary" /> }</div>
        <div class="chapter-content" [innerHTML]="chapter().content"></div>
      </div>
    </article>
    </p-card>
  `,
})
export class ChapterCardComponent {
  readonly chapter = input.required<Chapter>();
  readonly focus = output<string>();
}
