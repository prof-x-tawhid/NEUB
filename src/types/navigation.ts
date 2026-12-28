export type PageId =
  | 'home'
  | 'about'
  | 'academics'
  | 'department-detail'
  | 'program-detail'
  | 'admission'
  | 'research'
  | 'campus-life'
  | 'news'
  | 'news-detail'
  | 'notices'
  | 'notice-detail'
  | 'contact'
  | 'not-found';

export interface RouteState {
  page: PageId;
  subSection?: string;
  slug?: string;
}

export interface NavDropdownItem {
  label: string;
  description?: string;
  route?: RouteState;
  externalUrl?: string;
}

export interface NavMenuItem {
  id: string;
  label: string;
  route: RouteState;
  children?: NavDropdownItem[];
}

export interface BreadcrumbItem {
  label: string;
  route?: RouteState;
}
