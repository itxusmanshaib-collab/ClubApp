import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, AbstractControl, ValidationErrors } from '@angular/forms';

import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { MessageService, ConfirmationService } from 'primeng/api';
import { ConfirmDialogModule } from 'primeng/confirmdialog';

interface RegisteredUser {
  name: string;
  phoneNumber: string;
  password: string;
  role: 'supervisor' | 'player' | 'club';
}

function newPasswordMatchValidator(group: AbstractControl): ValidationErrors | null {
  const newPassword = group.get('newPassword')?.value;
  const confirmNewPassword = group.get('confirmNewPassword')?.value;
  if (!newPassword && !confirmNewPassword) return null;
  return newPassword === confirmNewPassword ? null : { passwordsMismatch: true };
}

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputTextModule,
    PasswordModule,
    ButtonModule,
    ToastModule,
    ConfirmDialogModule,
  ],
  providers: [MessageService, ConfirmationService],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
})
export class ProfilePage implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private messageService = inject(MessageService);
  private confirmationService = inject(ConfirmationService);

  editMode = false;
  saving = false;
  currentUser: RegisteredUser | null = null;

  form: FormGroup = this.fb.group(
    {
      name: ['', [Validators.required, Validators.minLength(3)]],
      newPassword: ['', [Validators.minLength(6)]],
      confirmNewPassword: [''],
    },
    { validators: [newPasswordMatchValidator] },
  );

  get name() { return this.form.get('name'); }
  get newPassword() { return this.form.get('newPassword'); }
  get confirmNewPassword() { return this.form.get('confirmNewPassword'); }

  ngOnInit(): void {
    this.loadCurrentUser();
  }

  private loadCurrentUser(): void {
    const raw = localStorage.getItem('current_user');
    if (!raw) {
      this.router.navigate(['/login']);
      return;
    }
    this.currentUser = JSON.parse(raw);
    this.form.patchValue({
      name: this.currentUser?.name,
      newPassword: '',
      confirmNewPassword: '',
    });
  }

  enableEdit(): void {
    this.editMode = true;
  }

  cancelEdit(): void {
    this.editMode = false;
    this.form.patchValue({
      name: this.currentUser?.name,
      newPassword: '',
      confirmNewPassword: '',
    });
    this.form.markAsPristine();
  }

  onSave(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    if (!this.currentUser) return;

    this.saving = true;
    const { name, newPassword } = this.form.value;

    const updatedUser: RegisteredUser = {
      ...this.currentUser,
      name: name.trim(),
      password: newPassword ? newPassword : this.currentUser.password,
    };

    const existingUsersRaw = localStorage.getItem('registered_users');
    const usersList: RegisteredUser[] = existingUsersRaw ? JSON.parse(existingUsersRaw) : [];
    const updatedList = usersList.map((u) =>
      u.phoneNumber === updatedUser.phoneNumber ? updatedUser : u,
    );

    localStorage.setItem('registered_users', JSON.stringify(updatedList));
    localStorage.setItem('current_user', JSON.stringify(updatedUser));
    this.currentUser = updatedUser;

    setTimeout(() => {
      this.saving = false;
      this.editMode = false;
      this.form.patchValue({ newPassword: '', confirmNewPassword: '' });
      this.messageService.add({
        severity: 'success',
        summary: 'Profile updated',
        detail: 'Your changes have been saved.',
      });
    }, 500);
  }

  confirmLogout(event: Event): void {
    this.confirmationService.confirm({
      target: event.target as EventTarget,
      message: 'Are you sure you want to log out?',
      header: 'Confirm Logout',
      icon: 'pi pi-exclamation-triangle',
      accept: () => this.logout(),
    });
  }

  private logout(): void {
    localStorage.removeItem('current_user');
    this.router.navigate(['/login']);
  }
}