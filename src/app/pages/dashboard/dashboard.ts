import { Component, OnInit } from '@angular/core';
import { AuthService, User } from '../../services/auth';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [FormsModule, CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {
  user: User | null = null;
  students: User[] = [];

  constructor(private auth: AuthService) {}

  ngOnInit(): void {
    // Get logged-in user from localStorage
    this.user = this.auth.getUser();
    console.log('Dashboard user:', this.user);

    if (!this.user) return; // if user not found, stop

    // For Pro user: list their students
    if (this.user.role === 'Pro') {
      this.students = [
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
    }
  }

  logout() {
    this.auth.logout();
  }
}
