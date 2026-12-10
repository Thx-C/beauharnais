// Generated from the original static site (one route per former .html page).
import { Routes } from '@angular/router';
import { legacyHtmlRedirect } from './core/legacy-html-redirect';

export const routes: Routes = [
  {
    path: 'cabinet',
    title: 'House of the Beauharnais',
    loadComponent: () => import('./pages/cabinet').then((m) => m.CabinetPage),
  },
  {
    path: 'en',
    title: 'House of the Beauharnais',
    loadComponent: () => import('./pages/en/home').then((m) => m.EnHomePage),
  },
  {
    path: 'en/cabinet',
    title: 'House of the Beauharnais',
    loadComponent: () => import('./pages/en/cabinet').then((m) => m.EnCabinetPage),
  },
  {
    path: 'en/family',
    title: 'House of the Beauharnais',
    loadComponent: () => import('./pages/en/family').then((m) => m.EnFamilyPage),
  },
  {
    path: 'en/links',
    title: 'House of the Beauharnais',
    loadComponent: () => import('./pages/en/links').then((m) => m.EnLinksPage),
  },
  {
    path: 'en/wiki',
    title: 'House of the Beauharnais',
    loadComponent: () => import('./pages/en/wiki').then((m) => m.EnWikiPage),
  },
  {
    path: 'en/wiki/blueyes',
    title: 'Blueyes | Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/en/wiki/blueyes').then((m) => m.EnWikiBlueyesPage),
  },
  {
    path: 'en/wiki/cour/amau',
    title: 'Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/en/wiki/cour/amau').then((m) => m.EnWikiCourAmauPage),
  },
  {
    path: 'en/wiki/cour/anisco',
    title: 'Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/en/wiki/cour/anisco').then((m) => m.EnWikiCourAniscoPage),
  },
  {
    path: 'en/wiki/cour/bastien',
    title: 'BastienDeBeauharnais | Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/en/wiki/cour/bastien').then((m) => m.EnWikiCourBastienPage),
  },
  {
    path: 'en/wiki/cour/kayz',
    title: 'KayzDeBeauharnais | Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/en/wiki/cour/kayz').then((m) => m.EnWikiCourKayzPage),
  },
  {
    path: 'en/wiki/cour/labarof',
    title: 'LabarofDeBeauharnais | Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/en/wiki/cour/labarof').then((m) => m.EnWikiCourLabarofPage),
  },
  {
    path: 'en/wiki/cour/mahdi',
    title: 'Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/en/wiki/cour/mahdi').then((m) => m.EnWikiCourMahdiPage),
  },
  {
    path: 'en/wiki/cour/mimile',
    title: 'House of the Beauharnais',
    loadComponent: () => import('./pages/en/wiki/cour/mimile').then((m) => m.EnWikiCourMimilePage),
  },
  {
    path: 'en/wiki/cour/nova',
    title: 'Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/en/wiki/cour/nova').then((m) => m.EnWikiCourNovaPage),
  },
  {
    path: 'en/wiki/cour/paul',
    title: 'Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/en/wiki/cour/paul').then((m) => m.EnWikiCourPaulPage),
  },
  {
    path: 'en/wiki/cour/romain',
    title: 'Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/en/wiki/cour/romain').then((m) => m.EnWikiCourRomainPage),
  },
  {
    path: 'en/wiki/cour/sororo',
    title: 'Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/en/wiki/cour/sororo').then((m) => m.EnWikiCourSororoPage),
  },
  {
    path: 'en/wiki/cour/sossola',
    title: 'Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/en/wiki/cour/sossola').then((m) => m.EnWikiCourSossolaPage),
  },
  {
    path: 'en/wiki/cour/trooper',
    title: 'Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/en/wiki/cour/trooper').then((m) => m.EnWikiCourTrooperPage),
  },
  {
    path: 'en/wiki/cour/yaking',
    title: 'Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/en/wiki/cour/yaking').then((m) => m.EnWikiCourYakingPage),
  },
  {
    path: 'en/wiki/cour/yoyo',
    title: 'Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/en/wiki/cour/yoyo').then((m) => m.EnWikiCourYoyoPage),
  },
  {
    path: 'en/wiki/cour/z_p',
    title: 'Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/en/wiki/cour/z_p').then((m) => m.EnWikiCourZPPage),
  },
  {
    path: 'en/wiki/ect/achi',
    title: 'Achifadolie | Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/en/wiki/ect/achi').then((m) => m.EnWikiEctAchiPage),
  },
  {
    path: 'en/wiki/ect/derek',
    title: 'Dekkeda | Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/en/wiki/ect/derek').then((m) => m.EnWikiEctDerekPage),
  },
  {
    path: 'en/wiki/ect/isco',
    title: 'Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/en/wiki/ect/isco').then((m) => m.EnWikiEctIscoPage),
  },
  {
    path: 'en/wiki/ect/mart',
    title: 'Marti_n4144 | Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/en/wiki/ect/mart').then((m) => m.EnWikiEctMartPage),
  },
  {
    path: 'en/wiki/ect/monarch',
    title: 'MonarchOfBees | Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/en/wiki/ect/monarch').then((m) => m.EnWikiEctMonarchPage),
  },
  {
    path: 'en/wiki/etienne',
    title: 'EtienneDeBeauharnais | Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/en/wiki/etienne').then((m) => m.EnWikiEtiennePage),
  },
  {
    path: 'en/wiki/ninja',
    title: 'NinjaDeBeauharnais | Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/en/wiki/ninja').then((m) => m.EnWikiNinjaPage),
  },
  {
    path: 'en/wiki/nobles',
    title: 'House of the Beauharnais',
    loadComponent: () => import('./pages/en/wiki/nobles').then((m) => m.EnWikiNoblesPage),
  },
  {
    path: 'en/wiki/redy',
    title: 'RedyDeBeauharnais | Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/en/wiki/redy').then((m) => m.EnWikiRedyPage),
  },
  {
    path: 'family',
    title: 'House of the Beauharnais',
    loadComponent: () => import('./pages/family').then((m) => m.FamilyPage),
  },
  {
    path: 'gallery',
    title: 'House of the Beauharnais',
    loadComponent: () => import('./pages/gallery').then((m) => m.GalleryPage),
  },
  {
    path: '',
    title: 'House of the Beauharnais',
    loadComponent: () => import('./pages/home').then((m) => m.HomePage),
  },
  {
    path: 'links',
    title: 'House of the Beauharnais',
    loadComponent: () => import('./pages/links').then((m) => m.LinksPage),
  },
  {
    path: 'wiki',
    title: 'House of the Beauharnais',
    loadComponent: () => import('./pages/wiki').then((m) => m.WikiPage),
  },
  {
    path: 'wiki/blueyes',
    title: 'Blueyes | Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/wiki/blueyes').then((m) => m.WikiBlueyesPage),
  },
  {
    path: 'wiki/c/amau',
    title: 'Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/wiki/c/amau').then((m) => m.WikiCAmauPage),
  },
  {
    path: 'wiki/c/anisco',
    title: 'Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/wiki/c/anisco').then((m) => m.WikiCAniscoPage),
  },
  {
    path: 'wiki/c/bastien',
    title: 'BastienDeBeauharnais | Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/wiki/c/bastien').then((m) => m.WikiCBastienPage),
  },
  {
    path: 'wiki/c/dubonar',
    title: 'Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/wiki/c/dubonar').then((m) => m.WikiCDubonarPage),
  },
  {
    path: 'wiki/c/kael',
    title: 'Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/wiki/c/kael').then((m) => m.WikiCKaelPage),
  },
  {
    path: 'wiki/c/kayz',
    title: 'KayzDeBeauharnais | Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/wiki/c/kayz').then((m) => m.WikiCKayzPage),
  },
  {
    path: 'wiki/c/labarof',
    title: 'LabarofDeBeauharnais | Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/wiki/c/labarof').then((m) => m.WikiCLabarofPage),
  },
  {
    path: 'wiki/c/mahdi',
    title: 'Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/wiki/c/mahdi').then((m) => m.WikiCMahdiPage),
  },
  {
    path: 'wiki/c/margot',
    title: 'Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/wiki/c/margot').then((m) => m.WikiCMargotPage),
  },
  {
    path: 'wiki/c/mimile',
    title: 'House of the Beauharnais',
    loadComponent: () => import('./pages/wiki/c/mimile').then((m) => m.WikiCMimilePage),
  },
  {
    path: 'wiki/c/ninja',
    title: 'NinjaDeBeauharnais | Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/wiki/c/ninja').then((m) => m.WikiCNinjaPage),
  },
  {
    path: 'wiki/c/nova',
    title: 'Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/wiki/c/nova').then((m) => m.WikiCNovaPage),
  },
  {
    path: 'wiki/c/paul',
    title: 'Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/wiki/c/paul').then((m) => m.WikiCPaulPage),
  },
  {
    path: 'wiki/c/romain',
    title: 'Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/wiki/c/romain').then((m) => m.WikiCRomainPage),
  },
  {
    path: 'wiki/c/sororo',
    title: 'Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/wiki/c/sororo').then((m) => m.WikiCSororoPage),
  },
  {
    path: 'wiki/c/sossola',
    title: 'Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/wiki/c/sossola').then((m) => m.WikiCSossolaPage),
  },
  {
    path: 'wiki/c/trooper',
    title: 'Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/wiki/c/trooper').then((m) => m.WikiCTrooperPage),
  },
  {
    path: 'wiki/c/yaking',
    title: 'Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/wiki/c/yaking').then((m) => m.WikiCYakingPage),
  },
  {
    path: 'wiki/c/yoyo',
    title: 'Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/wiki/c/yoyo').then((m) => m.WikiCYoyoPage),
  },
  {
    path: 'wiki/c/z_p',
    title: 'Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/wiki/c/z_p').then((m) => m.WikiCZPPage),
  },
  {
    path: 'wiki/e/achi',
    title: 'Achifadolie | Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/wiki/e/achi').then((m) => m.WikiEAchiPage),
  },
  {
    path: 'wiki/c/benmac',
    title: 'House of the Beauharnais',
    loadComponent: () => import('./pages/wiki/c/benmac').then((m) => m.WikiCBenmacPage),
  },
  {
    path: 'wiki/e/derek',
    title: 'Dekkeda | Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/wiki/e/derek').then((m) => m.WikiEDerekPage),
  },
  {
    path: 'wiki/c/fido',
    title: 'Fido | Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/wiki/c/fido').then((m) => m.WikiCFidoPage),
  },
  {
    path: 'wiki/c/dylan',
    title: 'Fido | Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/wiki/c/dylan').then((m) => m.WikiCDylanPage),
  },
  {
    path: 'wiki/e/isco',
    title: 'Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/wiki/e/isco').then((m) => m.WikiEIscoPage),
  },
  {
    path: 'wiki/e/mart',
    title: 'Marti_n4144 | Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/wiki/e/mart').then((m) => m.WikiEMartPage),
  },
  {
    path: 'wiki/e/monarch',
    title: 'MonarchOfBees | Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/wiki/e/monarch').then((m) => m.WikiEMonarchPage),
  },
  {
    path: 'wiki/etienne',
    title: 'EtienneDeBeauharnais | Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/wiki/etienne').then((m) => m.WikiEtiennePage),
  },
  {
    path: 'wiki/home',
    title: 'House of the Beauharnais',
    loadComponent: () => import('./pages/wiki/home').then((m) => m.WikiHomePage),
  },
  {
    path: 'wiki/nobles',
    title: 'House of the Beauharnais',
    loadComponent: () => import('./pages/wiki/nobles').then((m) => m.WikiNoblesPage),
  },
  {
    path: 'wiki/redy',
    title: 'RedyDeBeauharnais | Wiki | House of the Beauharnais',
    loadComponent: () => import('./pages/wiki/redy').then((m) => m.WikiRedyPage),
  },
  {
    path: 'wiki/sossola',
    title: 'House of the Beauharnais',
    loadComponent: () => import('./pages/wiki/sossola').then((m) => m.WikiSossolaPage),
  },
  // Some pages link to /wiki/ninja but the French page lives under /wiki/c/.
  { path: 'wiki/ninja', redirectTo: 'wiki/c/ninja' },
  {
    path: '**',
    canActivate: [legacyHtmlRedirect],
    title: 'House of the Beauharnais',
    loadComponent: () => import('./pages/not-found').then((m) => m.NotFoundPage),
  },
];
