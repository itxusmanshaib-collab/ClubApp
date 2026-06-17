import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TagModule } from 'primeng/tag';
import { AvatarModule } from 'primeng/avatar';

interface RankingEntry {
  rank: number;
  name: string;
  points: number;
  wins: number;
  losses: number;
  trend: 'up' | 'down' | 'same';
}

@Component({
  selector: 'app-ranking',
  standalone: true,
  imports: [CommonModule, TagModule, AvatarModule],
  templateUrl: './ranking.html',
  styleUrl: './ranking.scss',
})
export class RankingPage {
  readonly leaderboard = signal<RankingEntry[]>([
    { rank: 1, name: 'Ahmed Raza', points: 2480, wins: 32, losses: 4, trend: 'up' },
    { rank: 2, name: 'Bilal Khan', points: 2355, wins: 29, losses: 7, trend: 'up' },
    { rank: 3, name: 'Sara Malik', points: 2290, wins: 27, losses: 8, trend: 'down' },
    { rank: 4, name: 'Hassan Ali', points: 2150, wins: 24, losses: 10, trend: 'same' },
    { rank: 5, name: 'Usman Tariq', points: 2080, wins: 22, losses: 11, trend: 'up' },
    { rank: 6, name: 'Zainab Iqbal', points: 1990, wins: 20, losses: 13, trend: 'down' },
    { rank: 7, name: 'Fahad Sheikh', points: 1875, wins: 18, losses: 14, trend: 'same' },
    { rank: 8, name: 'Mariam Yousaf', points: 1790, wins: 17, losses: 15, trend: 'down' },
  ]);

  readonly currentUserName = computed(() => {
    const raw = localStorage.getItem('current_user');
    return raw ? JSON.parse(raw).name : null;
  });

  trendIcon(trend: RankingEntry['trend']): string {
    if (trend === 'up') return 'pi pi-arrow-up';
    if (trend === 'down') return 'pi pi-arrow-down';
    return 'pi pi-minus';
  }

  trendSeverity(trend: RankingEntry['trend']): 'success' | 'danger' | 'secondary' {
    if (trend === 'up') return 'success';
    if (trend === 'down') return 'danger';
    return 'secondary';
  }

  rankBadgeClass(rank: number): string {
    if (rank === 1) return 'rank-gold';
    if (rank === 2) return 'rank-silver';
    if (rank === 3) return 'rank-bronze';
    return '';
  }
}