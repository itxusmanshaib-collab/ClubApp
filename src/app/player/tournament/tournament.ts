import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

interface Tournament {
  id: string;
  name: string;
  date: string;
  location: string;
  status: 'upcoming' | 'ongoing' | 'completed';
  entryFee: string;
  slotsLeft: number;
  joined: boolean;
}

@Component({
  selector: 'app-tournament',
  standalone: true,
  imports: [CommonModule, ButtonModule, TagModule, ToastModule],
  providers: [MessageService],
  templateUrl: './tournament.html',
  styleUrl: './tournament.scss',
})
export class TournamentPage {
  readonly tournaments = signal<Tournament[]>([
    { id: 't1', name: 'Spring Championship', date: 'Jul 12, 2026', location: 'Lahore Sports Complex', status: 'upcoming', entryFee: 'Rs. 1,500', slotsLeft: 6, joined: false },
    { id: 't2', name: 'City Open League', date: 'Jun 18, 2026', location: 'Gaddafi Stadium Annex', status: 'ongoing', entryFee: 'Free', slotsLeft: 0, joined: true },
    { id: 't3', name: 'Junior Cup', date: 'Aug 02, 2026', location: 'Punjab Sports Board', status: 'upcoming', entryFee: 'Rs. 800', slotsLeft: 14, joined: false },
    { id: 't4', name: 'Regional Qualifier', date: 'May 30, 2026', location: 'National Stadium', status: 'completed', entryFee: 'Rs. 2,000', slotsLeft: 0, joined: true },
  ]);

  constructor(private messageService: MessageService) {}

  statusSeverity(status: Tournament['status']): 'success' | 'info' | 'secondary' {
    if (status === 'ongoing') return 'success';
    if (status === 'upcoming') return 'info';
    return 'secondary';
  }

  join(tournament: Tournament): void {
    if (tournament.joined || tournament.slotsLeft === 0) return;

    this.tournaments.update((list) =>
      list.map((t) =>
        t.id === tournament.id ? { ...t, joined: true, slotsLeft: t.slotsLeft - 1 } : t,
      ),
    );

    this.messageService.add({
      severity: 'success',
      summary: 'Joined!',
      detail: `You've registered for ${tournament.name}.`,
    });
  }
}