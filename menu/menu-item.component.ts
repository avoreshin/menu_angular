import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy, OnInit, AfterViewInit, OnDestroy, ChangeDetectorRef, inject } from '@angular/core';
import { RouterLink, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { MenuItem, MenuBadgeConfig } from './types';
import { MenuService } from './menu.service';
import { filter } from 'rxjs/operators';

@Component({
  selector: '[appMenuItem]',
  templateUrl: './menu-item.component.html',
  styleUrls: ['./menu-item.component.scss'],
  imports: [CommonModule, RouterLink],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MenuItemComponent implements OnInit, AfterViewInit, OnDestroy {
  @Input() menuItem!: MenuItem;
  @Input() badge?: MenuBadgeConfig;

  @Output() hoverItem = new EventEmitter<MenuItem>();
  @Output() toggleSubMenu = new EventEmitter<MenuItem>();
  @Output() selectItem = new EventEmitter<MenuItem>();
  @Output() itemClick = new EventEmitter<MenuItem>();

  protected cdr = inject(ChangeDetectorRef);
  protected router = inject(Router);
  protected menuService = inject(MenuService);
  private destroy$ = new Subject<void>();
  
  // Отслеживание expanded состояния
  protected isExpandedValue: boolean = false;
  
  isExpanded(): boolean {
    return this.isExpandedValue;
  }

  constructor() {
    // Subscribe to submenu toggle events
    this.menuService.onSubmenuToggle()
      .pipe(
        filter(({ item }) => {
          try {
            return item === this.menuItem;
          } catch (e) {
            return false;
          }
        }),
        takeUntil(this.destroy$),
      )
      .subscribe(({ item }) => {
        // Синхронизируем локальное состояние с состоянием элемента
        if (item) {
          this.isExpandedValue = item.expanded ?? false;
        }
        this.cdr.markForCheck();
      });

    // Subscribe to item select events to update selected state
    this.menuService.onItemSelect()
      .pipe(
        filter(({ item }) => {
          try {
            if (!item) {
              return false;
            }
            const currentItem = this.menuItem;
            // Check if this item or any of its children/parents was selected
            return item === currentItem || 
                   this.isItemRelated(item, currentItem);
          } catch (e) {
            return false;
          }
        }),
        takeUntil(this.destroy$),
      )
      .subscribe(() => {
        this.cdr.markForCheck();
      });

    // Subscribe to router navigation events to update state immediately
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntil(this.destroy$),
      )
      .subscribe(() => {
        const item = this.menuItem;
        // Синхронизируем expanded состояние только если оно изменилось
        const newExpanded = item.expanded ?? false;
        if (this.isExpandedValue !== newExpanded) {
          this.isExpandedValue = newExpanded;
        }
        this.cdr.markForCheck();
      });
  }

  private isItemRelated(item1: MenuItem, item2: MenuItem): boolean {
    // Check if items are related (parent-child relationship)
    let current: MenuItem | undefined = item1;
    while (current) {
      if (current === item2) return true;
      current = current.parent;
    }
    current = item2;
    while (current) {
      if (current === item1) return true;
      current = current.parent;
    }
    return false;
  }

  ngOnInit(): void {
    // Инициализируем expanded состояние
    this.isExpandedValue = this.menuItem.expanded ?? false;
  }

  ngAfterViewInit(): void {
    // Дополнительная инициализация если нужно
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onToggleSubMenu(item: MenuItem, event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    // Переключаем состояние напрямую в item, чтобы избежать конфликтов
    item.expanded = !(item.expanded ?? false);
    // Синхронизируем локальное состояние
    this.isExpandedValue = item.expanded;
    // Эмитим событие для родительского компонента
    this.toggleSubMenu.emit(item);
    // Принудительно запускаем change detection
    this.cdr.detectChanges();
  }

  onHoverItem(item: MenuItem): void {
    this.hoverItem.emit(item);
  }

  onSelectItem(item: MenuItem): void {
    this.selectItem.emit(item);
  }

  onItemClick(item: MenuItem, event?: Event): void {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    this.itemClick.emit(item);
  }

  getIconClass(icon: string | { icon: string; pack?: string } | undefined): string {
    if (!icon) {
      return '';
    }
    const iconName = typeof icon === 'string' ? icon : icon.icon;
    // Если иконка уже в формате Font Awesome (начинается с fa-), используем как есть
    if (iconName.startsWith('fa-') || iconName.startsWith('fas ') || iconName.startsWith('far ') || iconName.startsWith('fab ')) {
      return iconName;
    }
    // Иначе конвертируем имя иконки в Font Awesome класс
    return this.convertToFontAwesome(iconName);
  }

  convertToFontAwesome(iconName: string): string {
    // Маппинг популярных иконок на Font Awesome
    const iconMap: { [key: string]: string } = {
      'tuiIconHome': 'fas fa-home',
      'tuiIconBarChart': 'fas fa-chart-bar',
      'tuiIconFileText': 'fas fa-file-alt',
      'tuiIconUser': 'fas fa-user',
      'tuiIconUsers': 'fas fa-users',
      'tuiIconSettings': 'fas fa-cog',
      'tuiIconLock': 'fas fa-lock',
      'tuiIconFile': 'fas fa-file',
      'tuiIconEdit': 'fas fa-edit',
      'tuiIconImage': 'fas fa-image',
      'tuiIconFolder': 'fas fa-folder',
      'tuiIconTag': 'fas fa-tag',
      'tuiIconShoppingCart': 'fas fa-shopping-cart',
      'tuiIconPackage': 'fas fa-box',
      'tuiIconShoppingBag': 'fas fa-shopping-bag',
      'tuiIconPercent': 'fas fa-percent',
      'tuiIconTruck': 'fas fa-truck',
      'tuiIconSliders': 'fas fa-sliders-h',
      'tuiIconPalette': 'fas fa-palette',
      'tuiIconBell': 'fas fa-bell',
      'tuiIconShield': 'fas fa-shield-alt',
      'tuiIconDatabase': 'fas fa-database',
      'tuiIconLink': 'fas fa-link',
      'tuiIconCode': 'fas fa-code',
      'tuiIconGlobe': 'fas fa-globe',
      'tuiIconWebhook': 'fas fa-plug',
      'tuiIconBook': 'fas fa-book',
      'tuiIconHelpCircle': 'fas fa-question-circle',
      'tuiIconMessageSquare': 'fas fa-comment',
      'tuiIconMenu': 'fas fa-bars',
      'tuiIconTrendingUp': 'fas fa-arrow-trend-up',
      'tuiIconDownload': 'fas fa-download',
      'tuiIconCheckCircle': 'fas fa-check-circle',
    };
    
    // Убираем префикс tuiIcon если есть
    const cleanName = iconName.replace(/^tuiIcon/, '');
    
    // Проверяем маппинг
    if (iconMap[iconName]) {
      return iconMap[iconName];
    }
    
    // Пытаемся найти похожую иконку
    const lowerName = cleanName.toLowerCase();
    for (const [key, value] of Object.entries(iconMap)) {
      if (key.toLowerCase().includes(lowerName) || lowerName.includes(key.toLowerCase().replace('tuicon', ''))) {
        return value;
      }
    }
    
    // По умолчанию используем общую иконку
    return 'fas fa-circle';
  }

  getExpandStateIconClass(): string {
    // Когда меню открыто (expanded) - стрелка вниз, когда закрыто - вправо
    return this.isExpandedValue ? 'fas fa-chevron-down' : 'fas fa-chevron-right';
  }

  getBadgeClass(): string {
    if (!this.badge) {
      return 'menu-badge';
    }
    return `menu-badge badge-${this.badge.status || 'primary'}`;
  }

  trackByTitle(index: number, item: MenuItem): string {
    return item.title;
  }
}
