import { Component, computed, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TUTORIALS, TUTORIAL_IDS, TutorialId } from '../../data/tutorials.data';

@Component({
  selector: 'app-site-header',
  standalone: true,
  imports: [FormsModule, RouterLink, ButtonModule, InputTextModule, SelectModule],
  template: `
    <header class="topbar">
      <p-button class="menu-button" icon="pi pi-bars" [text]="true" [rounded]="true" (onClick)="menuToggle.emit()" [attr.aria-expanded]="menuOpen()" aria-label="Toggle chapter menu" />
      <div class="brand-wrap">
        <a class="home-link" routerLink="/" aria-label="Back to Siladitya's profile" title="Back to profile"><i class="pi pi-arrow-left" aria-hidden="true"></i></a>
        <a class="brand" href="#top" (click)="navigate.emit('top'); $event.preventDefault()">
          <span class="brand-mark">{{ meta().brandMark }}</span><span>{{ meta().brandName }}</span>
        </a>
      </div>
      <p-select class="tutorial-picker" [options]="tutorialOptions" optionLabel="label" optionValue="value" [ngModel]="tutorial()" (ngModelChange)="tutorialChange.emit($event)" [ariaLabel]="'Choose a tutorial'" />
      <label class="search">
        <i class="pi pi-search" aria-hidden="true"></i>
        <input pInputText type="search" [value]="query()" (input)="queryChange.emit($any($event.target).value)" placeholder="Search chapters" aria-label="Search chapters" />
        <kbd>/</kbd>
      </label>
    </header>
  `,
})
export class SiteHeaderComponent {
  readonly tutorialOptions = TUTORIAL_IDS.map(value => ({ label: TUTORIALS[value].name, value }));

  readonly tutorial = input<TutorialId>('angular');
  readonly meta = computed(() => TUTORIALS[this.tutorial()]);
  readonly query = input('');
  readonly menuOpen = input(false);
  readonly queryChange = output<string>();
  readonly tutorialChange = output<string>();
  readonly menuToggle = output<void>();
  readonly navigate = output<string>();
}
