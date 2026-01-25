import { Params, QueryParamsHandling } from '@angular/router';

export interface MenuBag {
  tag: string;
  item: MenuItem | null;
}

export interface MenuBadgeConfig {
  text?: string;
  dotMode?: boolean;
  status?: string;
}

export interface IconConfig {
  icon: string;
  pack?: string;
}


export interface MenuItem {
  /**
   * Item Title
   * @type {string}
   */
  title: string;
  
  /**
   * Item relative link (for routerLink)
   * @type {string}
   */
  link?: string;
  
  /**
   * Item URL (absolute)
   * @type {string}
   */
  url?: string;
  
  /**
   * Icon class name or icon config object
   * @type {string | IconConfig}
   */
  icon?: string | IconConfig;
  
  /**
   * Expanded by default
   * @type {boolean}
   */
  expanded?: boolean;
  
  /**
   * Badge component
   * @type {MenuBadgeConfig}
   */
  badge?: MenuBadgeConfig;
  
  /**
   * Children items
   * @type {MenuItem[]}
   */
  children?: MenuItem[];
  
  /**
   * HTML Link target
   * @type {string}
   */
  target?: string;
  
  /**
   * Hidden Item
   * @type {boolean}
   */
  hidden?: boolean;
  
  /**
   * Item is selected when partly or fully equal to the current url
   * @type {'full' | 'prefix'}
   */
  pathMatch?: 'full' | 'prefix';
  
  /**
   * Where this is a home item
   * @type {boolean}
   */
  home?: boolean;
  
  /**
   * Whether the item is just a group (non-clickable)
   * @type {boolean}
   */
  group?: boolean;
  
  /**
   * Whether the item skipLocationChange is true or false
   * @type {boolean}
   */
  skipLocationChange?: boolean;
  
  /**
   * Map of query parameters
   * @type {Params}
   */
  queryParams?: Params;
  
  queryParamsHandling?: QueryParamsHandling;
  
  parent?: MenuItem;
  
  selected?: boolean;
  
  data?: unknown;
  
  fragment?: string;
  
  preserveFragment?: boolean;
  
  /**
   * The name of a role in the ARIA specification
   * @type {string}
   */
  ariaRole?: string;
}
