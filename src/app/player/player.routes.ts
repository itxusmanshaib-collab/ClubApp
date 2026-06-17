import { Routes } from '@angular/router';

import { PlayerTabs } from './player-tabs';

export const PLAYER_ROUTES: Routes = [
  {
    path: '',
    component: PlayerTabs,
    children: [
      {
        path: 'profile',
        loadComponent: () =>
          import('./profile/profile').then((m) => m.ProfilePage),
      },
      {
        path: 'ranking',
        loadComponent: () =>
          import('./ranking/ranking').then((m) => m.RankingPage),
      },
      {
        path: 'tournament',
        loadComponent: () =>
          import('./tournament/tournament').then((m) => m.TournamentPage),
      },
      {
        path: '',
        redirectTo: 'profile',
        pathMatch: 'full',
      },
    ],
  },
];