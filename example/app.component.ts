import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MenuService } from '../menu/menu.service';
import { MenuItem } from '../menu/types';
import { MENU_ITEMS } from './menu-data';
import { MenuComponent } from '../menu/menu.component';

@Component({
  selector: 'app-root',
  template: `
    <div class="app-container">
      <aside class="sidebar">
        <h2 class="sidebar-title">Menu Example</h2>
        <taiga-menu 
          [items]="menuItems" 
          [tag]="'mainMenu'"
          [autoCollapse]="false">
        </taiga-menu>
        
        <div class="menu-controls">
          <h3>Menu Controls</h3>
          <button (click)="addMenuItem()" class="control-button">Add Item</button>
          <button (click)="collapseAll()" class="control-button">Collapse All</button>
          <button (click)="navigateHome()" class="control-button">Navigate Home</button>
          <button (click)="getSelectedItem()" class="control-button">Get Selected</button>
        </div>
        
        <div class="selected-info" *ngIf="selectedItemTitle">
          <p><strong>Selected:</strong> {{ selectedItemTitle }}</p>
        </div>
      </aside>
      
      <main class="content">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit {
  menuItems: MenuItem[] = MENU_ITEMS;
  selectedItemTitle: string = '';

  constructor(private menuService: MenuService) {}

  ngOnInit(): void {
    // Subscribe to menu item select events
    this.menuService.onItemSelect().subscribe((menuBag) => {
      if (menuBag.item) {
        this.selectedItemTitle = menuBag.item.title;
        console.log('Menu item selected:', menuBag.item.title);
      }
    });

    // Subscribe to menu item click events
    this.menuService.onItemClick().subscribe((menuBag) => {
      if (menuBag.item) {
        console.log('Menu item clicked:', menuBag.item.title);
      }
    });

    // Subscribe to submenu toggle events
    this.menuService.onSubmenuToggle().subscribe((menuBag) => {
      if (menuBag.item) {
        console.log('Submenu toggled:', menuBag.item.title, 'expanded:', menuBag.item.expanded);
      }
    });
  }

  addMenuItem(): void {
    const newItem: MenuItem = {
      title: 'New Item',
      link: '/new-item',
      icon: 'fas fa-plus',
    };
    this.menuService.addItems([newItem], 'mainMenu');
  }

  collapseAll(): void {
    this.menuService.collapseAll('mainMenu');
  }

  navigateHome(): void {
    this.menuService.navigateHome('mainMenu');
  }

  getSelectedItem(): void {
    this.menuService.getSelectedItem('mainMenu').subscribe((menuBag) => {
      if (menuBag.item) {
        alert(`Selected item: ${menuBag.item.title}`);
      } else {
        alert('No item selected');
      }
    });
  }
}
