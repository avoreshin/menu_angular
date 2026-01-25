import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-container">
      <h1>Settings</h1>
      <p>Manage your application settings here.</p>
      <div class="settings-section">
        <h2>General Settings</h2>
        <div class="setting-item">
          <label>Theme</label>
          <select>
            <option>Light</option>
            <option>Dark</option>
            <option>Auto</option>
          </select>
        </div>
        <div class="setting-item">
          <label>Language</label>
          <select>
            <option>English</option>
            <option>Russian</option>
            <option>Spanish</option>
          </select>
        </div>
      </div>
      <div class="settings-section">
        <h2>Notifications</h2>
        <div class="setting-item">
          <label>
            <input type="checkbox" checked>
            Email notifications
          </label>
        </div>
        <div class="setting-item">
          <label>
            <input type="checkbox">
            Push notifications
          </label>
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
      margin-bottom: 2rem;
    }
    .settings-section {
      margin-bottom: 2rem;
      padding: 1.5rem;
      background: #f9f9f9;
      border-radius: 0.5rem;
      border: 1px solid #e0e0e0;
    }
    .settings-section h2 {
      margin: 0 0 1rem 0;
      color: #333;
      font-size: 1.25rem;
    }
    .setting-item {
      margin-bottom: 1rem;
    }
    .setting-item label {
      display: block;
      margin-bottom: 0.5rem;
      color: #666;
      font-weight: 500;
    }
    .setting-item select {
      width: 100%;
      max-width: 300px;
      padding: 0.5rem;
      border: 1px solid #ddd;
      border-radius: 0.25rem;
      font-size: 1rem;
    }
    .setting-item input[type="checkbox"] {
      margin-right: 0.5rem;
    }
  `]
})
export class SettingsComponent {
}
