import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CHAPTERS, TUTORIALS, TUTORIAL_IDS } from '../../data/tutorials.data';
import { PROFILE } from './profile.data';

@Component({
  selector: 'app-profile-page',
  imports: [RouterLink],
  templateUrl: './profile-page.html'
})
export class ProfilePage {
  protected readonly profile = PROFILE;
  protected readonly contacts = PROFILE.contacts.filter(contact => contact.href);
  protected readonly year = new Date().getFullYear();
  protected readonly menuOpen = signal(false);

  protected readonly sections = [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'tutorials', label: 'Tutorials' },
    { id: 'contact', label: 'Contact' }
  ];

  protected readonly tutorials = TUTORIAL_IDS.map(id => {
    const chapters = CHAPTERS[id];
    return {
      id,
      ...TUTORIALS[id],
      chapterCount: chapters.length,
      highlights: [...new Set(chapters.flatMap(chapter => chapter.topics))].slice(0, 4)
    };
  });

  protected readonly totalChapters = this.tutorials.reduce((sum, tutorial) => sum + tutorial.chapterCount, 0);
}
