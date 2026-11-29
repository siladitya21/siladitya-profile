import { Component, input, output } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-site-header',
  standalone: true,
  imports: [ButtonModule, InputTextModule],
  template: `
    <header class="topbar">
      <p-button class="menu-button" icon="pi pi-bars" [text]="true" [rounded]="true" (onClick)="menuToggle.emit()" [attr.aria-expanded]="menuOpen()" aria-label="Toggle chapter menu" />
      <a class="brand" href="#top" (click)="navigate.emit('top'); $event.preventDefault()">
        <span class="brand-mark">{{ tutorial() === 'node' ? 'N' : 'A' }}</span><span>{{ tutorial() === 'node' ? 'Node.js Guide' : 'Angular Atlas' }}</span>
      </a>
      <label class="tutorial-picker">
        <span class="sr-only">Choose a tutorial</span>
        <select [value]="tutorial()" (change)="tutorialChange.emit($any($event.target).value)" aria-label="Choose a tutorial">
          <option value="angular">Angular</option>
          <option value="node">Node.js</option>
        </select>
      </label>
      <label class="search">
        <i class="pi pi-search" aria-hidden="true"></i>
        <input pInputText type="search" [value]="query()" (input)="queryChange.emit($any($event.target).value)" placeholder="Search chapters" aria-label="Search chapters" />
        <kbd>/</kbd>
      </label>
    </header>
  `,
})
export class SiteHeaderComponent {
  readonly tutorial = input<'angular' | 'node'>('angular');
  readonly query = input('');
  readonly menuOpen = input(false);
  readonly queryChange = output<string>();
  readonly tutorialChange = output<string>();
  readonly menuToggle = output<void>();
  readonly navigate = output<string>();
}
