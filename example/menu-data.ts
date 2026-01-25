/**
 * Example menu data for Angular 16 Menu Component
 */

import { MenuItem } from '../menu/types';

/**
 * Main menu items with various features demonstration
 */
export const MENU_ITEMS: MenuItem[] = [
  {
    title: 'Main Navigation',
    group: true,
    icon: 'fas fa-bars',
  },
  {
    title: 'Home',
    link: 'home',
    icon: 'fas fa-home',
    home: true,
    pathMatch: 'full',
  },
  {
    title: 'Dashboard',
    link: 'dashboard',
    icon: 'fas fa-chart-bar',
    badge: {
      text: 'New',
      status: 'success',
    },
  },
  {
    title: 'Products',
    icon: 'fas fa-box',
    children: [
      {
        title: 'All Products',
        link: '/products',
        icon: 'fas fa-list',
      },
      {
        title: 'Categories',
        link: '/products/categories',
        icon: 'fas fa-tag',
        badge: {
          text: '5',
          status: 'primary',
        },
      },
      {
        title: 'Add New',
        link: '/products/new',
        icon: 'fas fa-plus',
      },
    ],
    expanded: false,
  },
  {
    title: 'Orders',
    icon: 'fas fa-shopping-cart',
    children: [
      {
        title: 'All Orders',
        link: '/orders',
        icon: 'fas fa-list',
        badge: {
          text: '12',
          status: 'warning',
        },
      },
      {
        title: 'Pending',
        link: '/orders/pending',
        icon: 'fas fa-clock',
      },
      {
        title: 'Completed',
        link: '/orders/completed',
        icon: 'fas fa-check-circle',
      },
    ],
  },
  {
    title: 'Settings',
    icon: 'fas fa-cog',
    children: [
      {
        title: 'General',
        link: 'settings',
        icon: 'fas fa-sliders-h',
      },
      {
        title: 'Security',
        link: 'settings',
        icon: 'fas fa-shield-alt',
        badge: {
          dotMode: true,
          status: 'danger',
        },
      },
      {
        title: 'Notifications',
        link: 'settings',
        icon: 'fas fa-bell',
      },
    ],
  },
  {
    title: 'External Link',
    url: 'https://angular.io',
    target: '_blank',
    icon: 'fas fa-external-link-alt',
  },
    {
      title: 'Link with Query',
      link: 'dashboard',
      queryParams: { view: 'detailed', filter: 'active' },
      fragment: 'section1',
      icon: 'fas fa-link',
    },
];

/**
 * Simple menu items for basic usage example
 */
export const SIMPLE_MENU_ITEMS: MenuItem[] = [
  {
    title: 'Profile',
    link: '/profile',
    icon: 'fas fa-user',
  },
  {
    title: 'Messages',
    link: '/messages',
    icon: 'fas fa-comment',
    badge: {
      text: '3',
      status: 'primary',
    },
  },
  {
    title: 'Settings',
    link: '/settings',
    icon: 'fas fa-cog',
  },
  {
    title: 'Logout',
    link: '/logout',
    icon: 'fas fa-sign-out-alt',
  },
];

/**
 * Menu items with auto-collapse feature
 */
export const AUTO_COLLAPSE_MENU_ITEMS: MenuItem[] = [
  {
    title: 'Section 1',
    icon: 'fas fa-folder',
    children: [
      {
        title: 'Item 1.1',
        link: '/section1/item1',
      },
      {
        title: 'Item 1.2',
        link: '/section1/item2',
      },
    ],
  },
  {
    title: 'Section 2',
    icon: 'fas fa-folder',
    children: [
      {
        title: 'Item 2.1',
        link: '/section2/item1',
      },
      {
        title: 'Item 2.2',
        link: '/section2/item2',
      },
    ],
  },
  {
    title: 'Section 3',
    icon: 'fas fa-folder',
    children: [
      {
        title: 'Item 3.1',
        link: '/section3/item1',
      },
    ],
  },
];
