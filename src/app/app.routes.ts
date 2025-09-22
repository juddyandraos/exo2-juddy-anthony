import { Routes } from '@angular/router';
import {Accueil} from './components/accueil/accueil';
import {Liste} from './components/liste/liste';
import {Gestion} from './components/gestion/gestion';
import {Contact} from './components/contact/contact';

export const routes: Routes = [
  { path: '', component: Accueil },
  { path: 'liste', component: Liste},
  { path: 'gestion', component: Gestion},
  { path: 'contact', component: Contact},
  { path: '**', component: Accueil },
];
