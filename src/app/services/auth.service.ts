import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly STORAGE_KEY = 'registered_users';

  // Your existing register method...
  getUsers(): any[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  registerUser(userPayload: any): boolean {
    const users = this.getUsers();
    const exists = users.some(u => u.phoneNumber === userPayload.phoneNumber);
    if (exists) return false;
    users.push(userPayload);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(users));
    return true;
  }

  // ==========================================
  // ADD THIS NEW METHOD FOR LOGIN VALIDATION
  // ==========================================
  validateUser(loginPayload: any): { success: boolean; user?: any } {
    const users = this.getUsers();
    
    // Find a user matching the phone number
    const matchedUser = users.find(u => u.phoneNumber === loginPayload.phoneNumber);

    if (!matchedUser) {
      return { success: false }; // User not found
    }

    // Check if the password matches
    if (matchedUser.password === loginPayload.password) {
      return { success: true, user: matchedUser }; // Match found!
    }

    return { success: false }; // Wrong password
  }
}