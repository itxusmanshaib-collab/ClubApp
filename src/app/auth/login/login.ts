import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { CheckboxModule } from 'primeng/checkbox';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

interface RegisteredUser {
  name: string;
  phoneNumber: string;
  password: string;
  role: 'supervisor' | 'player' | 'club';
}

@Component({
  selector: 'app-login',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    InputTextModule,
    PasswordModule,
    CheckboxModule,
    ButtonModule,
    ToastModule,
  ],
  providers: [MessageService],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class LoginPage {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private messageService = inject(MessageService);

  submitting = false;

  form: FormGroup = this.fb.group({
    phoneNumber: ['', [Validators.required, Validators.pattern(/^(?:\+92|92|0)?3[0-9]{9}$/)]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    rememberMe: [false],
  });

  get phoneNumber() {
    return this.form.get('phoneNumber');
  }
  get password() {
    return this.form.get('password');
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting = true;

    const { phoneNumber, password } = this.form.value;

    setTimeout(() => {
      this.submitting = false;

      const existingUsersRaw = localStorage.getItem('registered_users');
      const usersList: RegisteredUser[] = existingUsersRaw ? JSON.parse(existingUsersRaw) : [];

      const matchedUser = usersList.find(
        (u) => u.phoneNumber === phoneNumber && u.password === password,
      );

      if (!matchedUser) {
        this.messageService.add({
          severity: 'error',
          summary: 'Login Failed',
          detail: 'Invalid phone number or password.',
        });
        return;
      }

      // Persist the logged-in session
      localStorage.setItem('current_user', JSON.stringify(matchedUser));

      this.messageService.add({
        severity: 'success',
        summary: 'Welcome back',
        detail: `Logged in as ${matchedUser.name}.`,
      });

      this.routeByRole(matchedUser.role);
    }, 600);
  }

  private routeByRole(role: RegisteredUser['role']): void {
    switch (role) {
      case 'player':
        this.router.navigate(['/player']);
        break;
      case 'supervisor':
        this.router.navigate(['/supervisor']);
        break;
      case 'club':
        this.router.navigate(['/club']);
        break;
      default:
        this.router.navigate(['/home']);
    }
  }
}