import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, Route } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

const pages = routes.filter((r): r is Route & { path: string } => !!r.loadComponent && r.path !== '**');

describe('migrated pages', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [App], providers: [provideRouter(routes)] });
  });

  it.each(pages.map((r) => '/' + r.path))('%s renders its content', async (url) => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl(url);
    await fixture.whenStable();
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    const content = el.querySelector('.container');
    expect(content).toBeTruthy();
    expect(content!.textContent!.trim().length > 10 || !!content!.querySelector('img')).toBe(true);
  });

  it('opens the image modal when a medal is clicked', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/wiki/c/amau');
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    el.querySelector<HTMLImageElement>('.medal-icon')!.click();
    fixture.detectChanges();
    expect(el.querySelector('.modal')!.classList).toContain('active');
  });
});
