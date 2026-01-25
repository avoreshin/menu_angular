import {
  Component,
  Input,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  OnInit,
  OnChanges,
  SimpleChanges,
  AfterViewInit,
  OnDestroy,
  PLATFORM_ID,
  inject,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router, NavigationEnd, NavigationExtras } from '@angular/router';
import { BehaviorSubject, Subject } from 'rxjs';
import { MenuBag } from './types';
import { takeUntil, filter } from 'rxjs/operators';
import { MenuItem } from './types';
import { MenuInternalService } from './menu.service';
import { convertToBoolProperty } from './helpers';
import { MenuItemComponent } from './menu-item.component';
import { CommonModule } from '@angular/common';

/**
 * Vertical menu component.
 *
 * Accepts a list of menu items and renders them accordingly. Supports multi-level menus.
 */
@Component({
  selector: 'taiga-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss'],
  imports: [CommonModule, MenuItemComponent],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MenuComponent implements OnInit, OnChanges, AfterViewInit, OnDestroy {
  /**
   * Tags a menu with some ID, can be later used in the menu service
   * to determine which menu triggered the action, if multiple menus exist on the page.
   */
  @Input() tag?: string;

  /**
   * List of menu items.
   */
  @Input() items!: MenuItem[];
  
  // Internal items for dynamic updates
  protected _items: MenuItem[] = [];

  /**
   * Collapse all opened submenus on the toggle event
   * Default value is "false"
   */
  private _autoCollapse = false;
  
  @Input() autoCollapse: boolean | string = false;

  protected platformId = inject(PLATFORM_ID);
  protected menuInternalService = inject(MenuInternalService);
  protected router = inject(Router);
  protected cdr = inject(ChangeDetectorRef);
  private destroy$ = new Subject<void>();

  constructor() {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['items'] && this.items) {
      this._items = [...this.items];
      this.menuInternalService.prepareItems(this._items);
      this.cdr.markForCheck();
    }
  }

  ngOnInit(): void {
    // Sync items input with internal array
    if (this.items) {
      if (this._items.length === 0) {
        this._items = [...this.items];
      }
      this._autoCollapse = convertToBoolProperty(this.autoCollapse);
      this.menuInternalService.prepareItems(this._items);
      this.cdr.markForCheck();
    }

    this.menuInternalService
      .onAddItem()
      .pipe(
        filter((data: { tag: string; items: MenuItem[] }) => this.compareTag(data.tag)),
        takeUntil(this.destroy$),
      )
      .subscribe((data) => this.onAddItem(data));

    this.menuInternalService
      .onNavigateHome()
      .pipe(
        filter((data: { tag: string }) => this.compareTag(data.tag)),
        takeUntil(this.destroy$),
      )
      .subscribe(() => this.navigateHome());

    this.menuInternalService
      .onGetSelectedItem()
      .pipe(
        filter((data: { tag: string; listener: BehaviorSubject<MenuBag> }) => this.compareTag(data.tag)),
        takeUntil(this.destroy$),
      )
      .subscribe((data: { tag: string; listener: BehaviorSubject<MenuBag> }) => {
        data.listener.next({ tag: this.tag || '', item: this.getSelectedItem(this._items) });
      });

    this.menuInternalService
      .onCollapseAll()
      .pipe(
        filter((data: { tag: string }) => this.compareTag(data.tag)),
        takeUntil(this.destroy$),
      )
      .subscribe(() => this.collapseAll());

    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntil(this.destroy$),
      )
      .subscribe(() => {
        this.menuInternalService.selectFromUrl(this._items, this.tag || '', this._autoCollapse);
        this.cdr.markForCheck();
      });
  }

  ngAfterViewInit(): void {
    setTimeout(() => this.menuInternalService.selectFromUrl(this._items, this.tag || '', this._autoCollapse));
  }

  onAddItem(data: { tag: string; items: MenuItem[] }): void {
    this._items = [...this._items, ...data.items];
    this.menuInternalService.prepareItems(this._items);
    this.menuInternalService.selectFromUrl(this._items, this.tag || '', this._autoCollapse);
    this.cdr.markForCheck();
  }

  onHoverItem(item: MenuItem): void {
    this.menuInternalService.itemHover(item, this.tag || '');
  }

  onToggleSubMenu(item: MenuItem): void {
    if (this._autoCollapse) {
      this.menuInternalService.collapseAll(this._items, this.tag || '', item);
    }
    // Состояние уже обновлено в menu-item компоненте, просто эмитим событие
    this.menuInternalService.submenuToggle(item, this.tag || '');
    this.cdr.markForCheck();
  }

  onSelectItem(item: MenuItem): void {
    this.menuInternalService.selectItem(item, this._items, this._autoCollapse, this.tag || '');
  }

  onItemClick(item: MenuItem): void {
    this.menuInternalService.itemClick(item, this.tag || '');
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  protected navigateHome(): void {
    const homeItem = this.getHomeItem(this._items);

    if (homeItem) {
      if (homeItem.link) {
        const extras: NavigationExtras = {
          queryParams: homeItem.queryParams,
          queryParamsHandling: homeItem.queryParamsHandling,
          fragment: homeItem.fragment,
          preserveFragment: homeItem.preserveFragment,
        };
        this.router.navigate([homeItem.link], extras);
      }

      if (homeItem.url && isPlatformBrowser(this.platformId)) {
        window.location.href = homeItem.url;
      }
    }
  }

  protected collapseAll(): void {
    this.menuInternalService.collapseAll(this._items, this.tag || '');
  }

  protected getHomeItem(items: MenuItem[]): MenuItem | undefined {
    for (const item of items) {
      if (item.home) {
        return item;
      }

      const homeItem = item.children && this.getHomeItem(item.children);
      if (homeItem) {
        return homeItem;
      }
    }

    return undefined;
  }

  protected compareTag(tag: string | undefined): boolean {
    return !tag || tag === this.tag;
  }

  protected getSelectedItem(items: MenuItem[]): MenuItem | null {
    let selected: MenuItem | null = null;
    items.forEach((item: MenuItem) => {
      if (item.selected) {
        selected = item;
      }
      if (item.selected && item.children && item.children.length > 0) {
        selected = this.getSelectedItem(item.children);
      }
    });
    return selected;
  }

  trackByTitle(index: number, item: MenuItem): string {
    return item.title;
  }
}
