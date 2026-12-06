import { Routes } from '@angular/router';
import { ProfilePage } from './pages/profile/profile-page';
import { TutorialsPage } from './pages/tutorials/tutorials-page';

export const routes: Routes = [
  { path: '', component: ProfilePage, title: 'Siladitya Datta — Frontend Developer' },
  { path: 'tutorials', component: TutorialsPage, title: 'Tutorials — Siladitya Datta' },
  { path: 'tutorials/:topic', component: TutorialsPage, title: 'Tutorials — Siladitya Datta' },
  {
    // Old links (e.g. /tutorials/courses/angular/week-01.html forwarded from
    // codeversecreatives) land in the tutorial library; anything else goes home.
    path: '**',
    redirectTo: ({ url }) => (url[0]?.path === 'tutorials' ? '/tutorials' : '/')
  }
];
