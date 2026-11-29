import { Component, input } from '@angular/core';
import { CardModule } from 'primeng/card';
import { ProgressBarModule } from 'primeng/progressbar';

@Component({
  selector: 'app-course-hero',
  standalone: true,
  imports: [CardModule, ProgressBarModule],
  template: `
    <section class="hero" aria-labelledby="page-title">
      <div class="hero-copy">
        <p class="eyebrow">Modern Angular syllabus</p>
        <h1 id="page-title">Learn Angular,<br /><em>chapter by chapter.</em></h1>
        <p class="lede">A practical field guide for building confident, maintainable Angular applications.</p>
      </div>
      <p-card styleClass="progress-card">
        <span class="progress-label">YOUR LEARNING PATH</span>
        <div class="progress-row"><strong>{{ chapterCount() }}</strong><span>curated chapters</span></div>
        <p-progressbar [value]="100" [showValue]="false" />
      </p-card>
    </section>
  `,
})
export class CourseHeroComponent {
  readonly chapterCount = input(0);
}
