import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-container">
      <h1>Dashboard</h1>
      <p>This is the dashboard page. Here you can see various statistics and metrics.</p>
      <div class="stats-grid">
        <div class="stat-card">
          <h3>Total Users</h3>
          <p class="stat-value">1,234</p>
        </div>
        <div class="stat-card">
          <h3>Total Orders</h3>
          <p class="stat-value">567</p>
        </div>
        <div class="stat-card">
          <h3>Revenue</h3>
          <p class="stat-value">$12,345</p>
        </div>
      </div>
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
      margin-bottom: 1.5rem;
    }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1rem;
      margin-top: 2rem;
    }
    .stat-card {
      background: #f5f5f5;
      padding: 1.5rem;
      border-radius: 0.5rem;
      border: 1px solid #e0e0e0;
    }
    .stat-card h3 {
      margin: 0 0 0.5rem 0;
      color: #666;
      font-size: 0.875rem;
      font-weight: 500;
    }
    .stat-value {
      margin: 0;
      font-size: 2rem;
      font-weight: 600;
      color: #333;
    }
  `]
})
export class DashboardComponent {
}
