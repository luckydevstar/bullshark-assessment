export interface Item {
  id: number;
  name: string;
  category: string;
  price: number;
  rating: number;
}

export type SortField = 'price' | 'rating';
export type SortOrder = 'asc' | 'desc';

export interface SortConfig {
  field: SortField;
  order: SortOrder;
}

