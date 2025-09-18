import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

export interface User {
  email: string;
  password: string;
  role: 'Pro' | 'Student';
  connectedTo?: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private users: User[] = [
    { email: 'pro@test.com', password: '123456', role: 'Pro' },
    {
      email: 'student1@test.com',
      password: '123456',
      role: 'Student',
      connectedTo: 'pro@test.com',
    },
    {
      email: 'student2@test.com',
      password: '123456',
      role: 'Student',
      connectedTo: 'pro@test.com',
    },
  ];

  constructor(private router: Router) {}

  login(email: string, password: string): boolean {
    const user = this.users.find((u) => u.email === email && u.password === password);
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
      return true;
    }
    return false;
  }

  getUser(): User | null {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  }

  logout() {
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }
}
