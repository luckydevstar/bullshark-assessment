import type { Item, SortConfig } from '../types/item';

/**
 * Filter items by search query (case-insensitive, partial match)
 */
export const filterBySearch = (items: Item[], query: string): Item[] => {
  if (!query.trim()) return items;
  
  const lowerQuery = query.toLowerCase();
  return items.filter(item => 
    item.name.toLowerCase().includes(lowerQuery)
  );
};

/**
 * Filter items by category
 */
export const filterByCategory = (items: Item[], category: string): Item[] => {
  if (category === 'All') return items;
  return items.filter(item => item.category === category);
};

/**
 * Filter items to show only favourites
 */
export const filterByFavourites = (items: Item[], favouriteIds: number[]): Item[] => {
  return items.filter(item => favouriteIds.includes(item.id));
};

/**
 * Sort items by field and order
 */
export const sortItems = (items: Item[], config: SortConfig): Item[] => {
  const sorted = [...items].sort((a, b) => {
    const aValue = a[config.field];
    const bValue = b[config.field];
    
    if (config.order === 'asc') {
      return aValue - bValue;
    } else {
      return bValue - aValue;
    }
  });
  
  return sorted;
};

/**
 * Get unique categories from items
 */
export const getUniqueCategories = (items: Item[]): string[] => {
  const categories = items.map(item => item.category);
  return Array.from(new Set(categories)).sort();
};

