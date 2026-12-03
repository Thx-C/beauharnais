import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renders the French header by default', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/');
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.site-title')?.textContent).toContain('MAISON BEAUHARNAIS');
    expect(el.querySelector('#lang-btn')?.textContent?.trim()).toBe('EN');
  });

  it('switches to English under /en', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/en/wiki');
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.site-title')?.textContent).toContain('HOUSE OF THE BEAUHARNAIS');
    expect(el.querySelector('.nav-link.active')?.textContent?.trim()).toBe('Wiki');
  });

  it('redirects legacy .html URLs', async () => {
    const router = TestBed.inject(Router);
    TestBed.createComponent(App);
    await router.navigateByUrl('/wiki/c/amau.html');
    expect(router.url).toBe('/wiki/c/amau');
  });
});
