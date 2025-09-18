import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  // imports: [
  //   RouterOutlet,
  //   FormsModule, // 👈 makes ngModel available app-wide
  // ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('role-based-app');
}
