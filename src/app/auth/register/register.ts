import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
  AbstractControl,
  ValidationErrors,
} from '@angular/forms';

import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { CheckboxModule } from 'primeng/checkbox';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

type Role = 'supervisor' | 'player' | 'club';

// Validator: confirmPassword must match password
function passwordsMatchValidator(group: AbstractControl): ValidationErrors | null {
  const password = group.get('password')?.value;
  const confirmPassword = group.get('confirmPassword')?.value;
  return password === confirmPassword ? null : { passwordsMismatch: true };
}

// Validator: at least one role checkbox must be checked
function roleRequiredValidator(group: AbstractControl): ValidationErrors | null {
  const { isSupervisor, isPlayer, isClub } = group.value;
  return isSupervisor || isPlayer || isClub ? null : { roleRequired: true };
}

@Component({
  selector: 'app-register',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputTextModule,
    PasswordModule,
    CheckboxModule,
    ButtonModule,
    ToastModule,
    RouterLink
  ],
  providers: [MessageService],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private messageService = inject(MessageService);

  submitting = false;

  form: FormGroup = this.fb.group(
    {
      name: ['', [Validators.required, Validators.minLength(3)]],
      phoneNumber: [
        '',
        [Validators.required,Validators.pattern(/^(?:\+92|92|0)?3[0-9]{9}$/)],
      ],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]],
      isSupervisor: [false],
      isPlayer: [false],
      isClub: [false],
    },
    { validators: [passwordsMatchValidator, roleRequiredValidator] },
  );

  get name() {
    return this.form.get('name');
  }
  get phoneNumber() {
    return this.form.get('phoneNumber');
  }
  get password() {
    return this.form.get('password');
  }
  get confirmPassword() {
    return this.form.get('confirmPassword');
  }

  // Ensures only one role checkbox is checked at a time
  // onRoleChange(role: Role): void {
  //   const controls = {
  //     supervisor: this.form.get('isSupervisor'),
  //     player: this.form.get('isPlayer'),
  //     club: this.form.get('isClub'),
  //   };

  //   Object.entries(controls).forEach(([key, control]) => {
  //     if (key !== role) {
  //       control?.setValue(false);
  //     }
  //   });
  // }

  // Roles ko directly setValue se toggle karo
onRoleChange(role: Role): void {
  const isSupervisor = role === 'supervisor';
  const isPlayer = role === 'player';
  const isClub = role === 'club';

  this.form.patchValue({ isSupervisor, isPlayer, isClub });
}

  getSelectedRole(): Role | null {
    const { isSupervisor, isPlayer, isClub } = this.form.value;
    if (isSupervisor) return 'supervisor';
    if (isPlayer) return 'player';
    if (isClub) return 'club';
    return null;
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();

      if (this.form.errors?.['roleRequired']) {
        this.messageService.add({
          severity: 'warn',
          summary: 'Role required',
          detail: 'Please select Supervisor, Player, or Club.',
        });
      }
      return;
    }

    this.submitting = true;

    const payload = {
      name: this.name?.value,
      phoneNumber: this.phoneNumber?.value,
      password: this.password?.value,
      role: this.getSelectedRole(),
    };

    // TODO: replace with your actual auth/register service call
    console.log('Register payload:', payload);

    // setTimeout(() => {
    //   this.submitting = false;
    //   this.messageService.add({
    //     severity: 'success',
    //     summary: 'Account created',
    //     detail: 'You can now log in.',
    //   });
    //   this.router.navigate(['/login']);
    // }, 800);
 // Inside your onSubmit() method, replace the setTimeout block with this:
setTimeout(() => {
  this.submitting = false;

  // 1. Retrieve existing users from localStorage or initialize empty array
  const existingUsersRaw = localStorage.getItem('registered_users');
  const usersList = existingUsersRaw ? JSON.parse(existingUsersRaw) : [];

  // 2. Prevent duplicate registrations based on phoneNumber
  const userExists = usersList.some((u: any) => u.phoneNumber === payload.phoneNumber);
  
  if (userExists) {
    this.messageService.add({
      severity: 'error',
      summary: 'Registration Failed',
      detail: 'A user with this phone number already exists.',
    });
    return;
  }

  // 3. Add the new user payload to our list
  usersList.push(payload);

  // 4. Save the updated list back to localStorage (Must convert object to string)
  localStorage.setItem('registered_users', JSON.stringify(usersList));

  this.messageService.add({
    severity: 'success',
    summary: 'Account created',
    detail: 'You can now log in.',
  });
  
  this.router.navigate(['/login']);
}, 800);
  }
}