import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { DatePickerModule } from 'primeng/datepicker'; 
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { CardModule } from 'primeng/card';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { Tournament } from '../models/tournament.model';

@Component({
  selector: 'app-club-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputTextModule,
    InputNumberModule,
    DatePickerModule, 
    ButtonModule,
    DialogModule,
    CardModule,
    ToastModule
  ],
  providers: [MessageService],
  templateUrl: './club-dashboard.html',
  styleUrl: './club-dashboard.scss'
})
export class ClubDashboard implements OnInit { 
  private fb = inject(FormBuilder);
  private messageService = inject(MessageService);
  private router = inject(Router);
  currentClub: any = null;
  tournaments: Tournament[] = [];
  displayAddModal = false;
  submitting = false;
  tournamentForm!: FormGroup;

  ngOnInit(): void {
    const session = localStorage.getItem('current_user');
    if (!session) {
      this.router.navigate(['/login']);
      return;
    }
    this.currentClub = JSON.parse(session);
    if (this.currentClub.role !== 'club') {
      this.router.navigate(['/login']); 
      return;
    }
    this.initForm();
    this.loadTournaments();
  }

  initForm(): void {
    this.tournamentForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(5)]],
      startDate: [null, Validators.required],
      endDate: [null, Validators.required],
      location: ['', Validators.required],
      teamsLimit: [8, [Validators.required, Validators.min(2)]]
    });
  }

  loadTournaments(): void {
    const rawTournaments = localStorage.getItem('club_tournaments');
    const allTournaments: Tournament[] = rawTournaments ? JSON.parse(rawTournaments) : [];
    this.tournaments = allTournaments.filter(t => t.clubPhone === this.currentClub.phoneNumber);
  }

  openAddModal(): void {
    this.tournamentForm.reset({ teamsLimit: 8 });
    this.displayAddModal = true;
  }

  onAddTournament(): void {
    if (this.tournamentForm.invalid) {
      this.tournamentForm.markAllAsTouched();
      return;
    }

    this.submitting = true;

    const formValue = this.tournamentForm.value;
    
    const newTournament: Tournament = {
      id: 'TRN-' + Math.floor(100000 + Math.random() * 900000), 
      title: formValue.title,
      startDate: formValue.startDate.toISOString().split('T')[0], 
      endDate: formValue.endDate.toISOString().split('T')[0],
      location: formValue.location,
      teamsLimit: formValue.teamsLimit,
      clubPhone: this.currentClub.phoneNumber 
    };

    setTimeout(() => {
      const rawTournaments = localStorage.getItem('club_tournaments');
      const allTournaments = rawTournaments ? JSON.parse(rawTournaments) : [];
      allTournaments.push(newTournament);
      localStorage.setItem('club_tournaments', JSON.stringify(allTournaments));
      this.tournaments.push(newTournament);
      this.submitting = false;
      this.displayAddModal = false; 
      this.messageService.add({
        severity: 'success',
        summary: 'Success',
        detail: 'Tournament created successfully!'
      });
    }, 500);
  }

  logout(): void {
    localStorage.removeItem('current_user');
    this.router.navigate(['/login']);
  }
}