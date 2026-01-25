import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-container">
      <h1>Home Page</h1>
      <p>Welcome to the home page! This is a simple example page for the Angular 16 Menu component.</p>
      <p>You can navigate to other pages using the menu on the left.</p>
    </div>
  `,
  styles: [`
    .page-container {
      padding: 2rem;
    }
    h1 {
      color: #333;
      margin-bottom: 1rem;
    }
    p {
      color: #666;
      line-height: 1.6;
      margin-bottom: 0.5rem;
    }
  `]
})
export class HomeComponent {
}
