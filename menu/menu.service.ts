
import { Injectable } from '@angular/core';
import { Location } from '@angular/common';
import { Observable, BehaviorSubject, ReplaySubject, Subject } from 'rxjs';
import { share } from 'rxjs/operators';
import { MenuItem, MenuBag } from './types';
import { isFragmentContain, isFragmentEqual, isUrlPathContain, isUrlPathEqual } from './url-matching-helpers';

/**
 * Menu Service. Allows you to listen to menu events, or to interact with a menu.
 */
@Injectable({
  providedIn: 'root'
})
export class MenuService {
  private readonly itemClick$ = new Subject<MenuBag>();
  private readonly addItems$ = new ReplaySubject<{ tag: string; items: MenuItem[] }>(1);
  private readonly navigateHome$ = new ReplaySubject<{ tag: string }>(1);
  private readonly getSelectedItem$ = new ReplaySubject<{ tag: string; listener: BehaviorSubject<MenuBag> }>(1);
  private readonly itemSelect$ = new ReplaySubject<MenuBag>(1);
  private readonly itemHover$ = new ReplaySubject<MenuBag>(1);
  private readonly submenuToggle$ = new ReplaySubject<MenuBag>(1);
  private readonly collapseAll$ = new ReplaySubject<{ tag: string }>(1);
  /**
   * Add items to the end of the menu items list
   * @param {MenuItem[]} items
   * @param {string} tag
   */
  addItems(items: MenuItem[], tag?: string): void {
    this.addItems$.next({ tag: tag || '', items });
  }

  /**
   * Collapses all menu items
   * @param {string} tag
   */
  collapseAll(tag?: string): void {
    this.collapseAll$.next({ tag: tag || '' });
  }

  /**
   * Navigate to the home menu item
   * @param {string} tag
   */
  navigateHome(tag?: string): void {
    this.navigateHome$.next({ tag: tag || '' });
  }

  /**
   * Returns currently selected item. Won't subscribe to the future events.
   * @param {string} tag
   * @returns {Observable<MenuBag>}
   */
  getSelectedItem(tag?: string): Observable<MenuBag> {
    const listener = new BehaviorSubject<MenuBag>({ tag: tag || '', item: null });

    this.getSelectedItem$.next({ tag: tag || '', listener });

    return listener.asObservable();
  }

  onItemClick(): Observable<MenuBag> {
    return this.itemClick$.pipe(share());
  }

  onItemSelect(): Observable<MenuBag> {
    return this.itemSelect$.pipe(share());
  }

  onItemHover(): Observable<MenuBag> {
    return this.itemHover$.pipe(share());
  }

  onSubmenuToggle(): Observable<MenuBag> {
    return this.submenuToggle$.pipe(share());
  }

  // Internal methods for MenuInternalService
  onAddItem(): Observable<{ tag: string; items: MenuItem[] }> {
    return this.addItems$.pipe(share());
  }

  onNavigateHome(): Observable<{ tag: string }> {
    return this.navigateHome$.pipe(share());
  }

  onCollapseAll(): Observable<{ tag: string }> {
    return this.collapseAll$.pipe(share());
  }

  onGetSelectedItem(): Observable<{ tag: string; listener: BehaviorSubject<MenuBag> }> {
    return this.getSelectedItem$.pipe(share());
  }

  // Internal methods for emitting events (used by MenuInternalService)
  emitItemHover(bag: MenuBag): void {
    this.itemHover$.next(bag);
  }

  emitSubmenuToggle(bag: MenuBag): void {
    this.submenuToggle$.next(bag);
  }

  emitItemSelect(bag: MenuBag): void {
    this.itemSelect$.next(bag);
  }

  emitItemClick(bag: MenuBag): void {
    this.itemClick$.next(bag);
  }
}

@Injectable({
  providedIn: 'root'
})
export class MenuInternalService {
  constructor(private location: Location, private menuService: MenuService) {}

  prepareItems(items: MenuItem[]): void {
    items.forEach((i) => {
      this.setParent(i);
    });
  }

  selectFromUrl(items: MenuItem[], tag: string, collapseOther: boolean = false): void {
    const selectedItem = this.findItemByUrl(items);
    if (selectedItem) {
      this.selectItem(selectedItem, items, collapseOther, tag);
    }
  }

  selectItem(item: MenuItem, items: MenuItem[], collapseOther: boolean = false, tag: string): void {
    const unselectedItems = this.resetSelection(items);
    const collapsedItems = collapseOther ? this.collapseItems(items) : [];

    for (const parent of this.getParents(item)) {
      parent.selected = true;
      // emit event only for items that weren't selected before ('unselectedItems' contains items that were selected)
      if (!unselectedItems.includes(parent)) {
        this.itemSelect(parent, tag);
      }

      const wasNotExpanded = !parent.expanded;
      parent.expanded = true;
      const i = collapsedItems.indexOf(parent);
      // emit event only for items that weren't expanded before.
      // 'collapsedItems' contains items that were expanded, so no need to emit event.
      // in case 'collapseOther' is false, 'collapsedItems' will be empty,
      // so also check if item isn't expanded already ('wasNotExpanded').
      if (i === -1 && wasNotExpanded) {
        this.submenuToggle(parent, tag);
      } else {
        collapsedItems.splice(i, 1);
      }
    }

    item.selected = true;
    // emit event only for items that weren't selected before ('unselectedItems' contains items that were selected)
    if (!unselectedItems.includes(item)) {
      this.itemSelect(item, tag);
    }

    // remaining items which wasn't expanded back after expanding all currently selected items
    for (const collapsedItem of collapsedItems) {
      this.submenuToggle(collapsedItem, tag);
    }
  }

  collapseAll(items: MenuItem[], tag: string, except?: MenuItem): void {
    const collapsedItems = this.collapseItems(items, except);

    for (const item of collapsedItems) {
      this.submenuToggle(item, tag);
    }
  }

  onAddItem(): Observable<{ tag: string; items: MenuItem[] }> {
    return this.menuService.onAddItem();
  }

  onNavigateHome(): Observable<{ tag: string }> {
    return this.menuService.onNavigateHome();
  }

  onCollapseAll(): Observable<{ tag: string }> {
    return this.menuService.onCollapseAll();
  }

  onGetSelectedItem(): Observable<{ tag: string; listener: BehaviorSubject<MenuBag> }> {
    return this.menuService.onGetSelectedItem();
  }

  itemHover(item: MenuItem, tag?: string): void {
    this.menuService.emitItemHover({ tag: tag || '', item });
  }

  submenuToggle(item: MenuItem, tag?: string): void {
    this.menuService.emitSubmenuToggle({ tag: tag || '', item });
  }

  itemSelect(item: MenuItem, tag?: string): void {
    this.menuService.emitItemSelect({ tag: tag || '', item });
  }

  itemClick(item: MenuItem, tag?: string): void {
    this.menuService.emitItemClick({ tag: tag || '', item });
  }

  onItemSelect(): Observable<MenuBag> {
    return this.menuService.onItemSelect();
  }

  onItemHover(): Observable<MenuBag> {
    return this.menuService.onItemHover();
  }

  onSubmenuToggle(): Observable<MenuBag> {
    return this.menuService.onSubmenuToggle();
  }

  onItemClick(): Observable<MenuBag> {
    return this.menuService.onItemClick();
  }

  /**
   * @returns item parents in top-down order
   */
  private getParents(item: MenuItem): MenuItem[] {
    const parents: MenuItem[] = [];

    let parent = item.parent;
    while (parent) {
      parents.unshift(parent);
      parent = parent.parent;
    }

    return parents;
  }

  /**
   * Unselect all given items deeply.
   * @param items array of items to unselect.
   * @returns items which selected value was changed.
   */
  private resetSelection(items: MenuItem[]): MenuItem[] {
    const unselectedItems: MenuItem[] = [];

    for (const item of items) {
      if (item.selected) {
        unselectedItems.push(item);
      }
      item.selected = false;

      if (item.children) {
        unselectedItems.push(...this.resetSelection(item.children));
      }
    }

    return unselectedItems;
  }

  /**
   * Collapse all given items deeply.
   * @param items array of items to collapse.
   * @param except menu item which shouldn't be collapsed, also disables collapsing for parents of this item.
   * @returns items which expanded value was changed.
   */
  private collapseItems(items: MenuItem[], except?: MenuItem): MenuItem[] {
    const collapsedItems: MenuItem[] = [];

    for (const item of items) {
      if (except && (item === except || this.isParent(item, except))) {
        continue;
      }

      if (item.expanded) {
        collapsedItems.push(item);
      }
      item.expanded = false;

      if (item.children) {
        collapsedItems.push(...this.collapseItems(item.children));
      }
    }

    return collapsedItems;
  }

  private setParent(item: MenuItem): void {
    if (item.children) {
      item.children.forEach((child) => {
        child.parent = item;
        this.setParent(child);
      });
    }
  }

  /**
   * Find deepest item which link matches current URL path.
   * @param items array of items to search in.
   * @returns found item of undefined.
   */
  private findItemByUrl(items: MenuItem[]): MenuItem | undefined {
    let selectedItem: MenuItem | undefined;

    items.some((item) => {
      if (item.children) {
        selectedItem = this.findItemByUrl(item.children);
      }
      if (!selectedItem && this.isSelectedInUrl(item)) {
        selectedItem = item;
      }

      return selectedItem;
    });

    return selectedItem;
  }

  private isSelectedInUrl(item: MenuItem): boolean {
    const exact: boolean = item.pathMatch === 'full';
    const link: string | undefined = item.link;

    if (!link) {
      return false;
    }

    const isSelectedInPath = exact
      ? isUrlPathEqual(this.location.path(), link)
      : isUrlPathContain(this.location.path(), link);

    if (isSelectedInPath && item.fragment != null) {
      return exact
        ? isFragmentEqual(this.location.path(true), item.fragment)
        : isFragmentContain(this.location.path(true), item.fragment);
    }

    return isSelectedInPath;
  }

  private isParent(item: MenuItem, possibleChild: MenuItem): boolean {
    return possibleChild.parent ? possibleChild.parent === item || this.isParent(item, possibleChild.parent) : false;
  }
}
