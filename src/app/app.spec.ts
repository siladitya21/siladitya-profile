import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('shows the profile at the root route with a Tutorials section', async () => {
    const harness = await RouterTestingHarness.create('/');
    const page = harness.routeNativeElement as HTMLElement;
    expect(page.querySelector('h1')?.textContent).toContain("Hi, I'm Siladitya");
    expect(page.querySelector('#tutorials h2')?.textContent).toContain('Learn with me');
    expect(page.querySelectorAll('.pf-tutorial').length).toBe(3);
  });

  it('redirects old tutorial paths to the tutorial library', async () => {
    const harness = await RouterTestingHarness.create('/tutorials/courses/angular/week-01.html');
    expect(TestBed.inject(Router).url).toBe('/tutorials');
    expect(harness.routeNativeElement?.querySelector('.app-shell')).toBeTruthy();
  });
});
