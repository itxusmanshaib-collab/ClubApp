import { Routes } from '@angular/router';
import { PlayerTabs } from './player/player-tabs';
import { ClubDashboard } from './club/club-dashboard';

export const routes: Routes = [
  {
    path: 'register',
    loadComponent: () => import('./auth/register/register').then((m) => m.Register),
  },
  {
    path: 'login',
    loadComponent: () => import('./auth/login/login').then((m) => m.LoginPage),
  },
  {
    path: 'player',
    loadChildren: () => import('./player/player.routes').then((m) => m.PLAYER_ROUTES),
  },
  { path: 'player', component: PlayerTabs },
  { path: 'club', component: ClubDashboard },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];