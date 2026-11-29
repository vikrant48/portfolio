import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { CaresyncComponent } from './pages/caresync/caresync.component';

// Both routes are prerendered to static HTML at build time.
export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'caresync', component: CaresyncComponent },
  { path: '**', redirectTo: '' },
];
