import { describe, it, expect } from 'vitest';
import { filterBySearch, filterByCategory, filterByFavourites, sortItems, getUniqueCategories } from '../filters';
import type { Item } from '../../types/item';

const mockItems: Item[] = [
  { id: 1, name: 'Aurora Lamp', category: 'Home', price: 39.99, rating: 4.4 },
  { id: 2, name: 'Trailblazer Backpack', category: 'Outdoors', price: 69.5, rating: 4.7 },
  { id: 3, name: 'Breeze Running Shoes', category: 'Sports', price: 89.0, rating: 4.2 },
  { id: 4, name: 'Nimbus Headphones', category: 'Electronics', price: 129.99, rating: 4.6 },
];

describe('filterBySearch', () => {
  it('should return all items when query is empty', () => {
    const result = filterBySearch(mockItems, '');
    expect(result).toEqual(mockItems);
  });

  it('should filter items by name (case-insensitive)', () => {
    const result = filterBySearch(mockItems, 'lamp');
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('Aurora Lamp');
  });

  it('should handle partial matches', () => {
    const result = filterBySearch(mockItems, 'back');
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('Trailblazer Backpack');
  });

  it('should return empty array when no matches', () => {
    const result = filterBySearch(mockItems, 'xyz');
    expect(result).toHaveLength(0);
  });
});

describe('filterByCategory', () => {
  it('should return all items when category is "All"', () => {
    const result = filterByCategory(mockItems, 'All');
    expect(result).toEqual(mockItems);
  });

  it('should filter items by specific category', () => {
    const result = filterByCategory(mockItems, 'Home');
    expect(result).toHaveLength(1);
    expect(result[0].category).toBe('Home');
  });

  it('should return empty array when category has no items', () => {
    const result = filterByCategory(mockItems, 'Books');
    expect(result).toHaveLength(0);
  });
});

describe('filterByFavourites', () => {
  it('should return only favourited items', () => {
    const favourites = [1, 3];
    const result = filterByFavourites(mockItems, favourites);
    expect(result).toHaveLength(2);
    expect(result[0].id).toBe(1);
    expect(result[1].id).toBe(3);
  });

  it('should return empty array when no favourites', () => {
    const result = filterByFavourites(mockItems, []);
    expect(result).toHaveLength(0);
  });
});

describe('sortItems', () => {
  it('should sort by price ascending', () => {
    const result = sortItems(mockItems, { field: 'price', order: 'asc' });
    expect(result[0].price).toBe(39.99);
    expect(result[result.length - 1].price).toBe(129.99);
  });

  it('should sort by price descending', () => {
    const result = sortItems(mockItems, { field: 'price', order: 'desc' });
    expect(result[0].price).toBe(129.99);
    expect(result[result.length - 1].price).toBe(39.99);
  });

  it('should sort by rating ascending', () => {
    const result = sortItems(mockItems, { field: 'rating', order: 'asc' });
    expect(result[0].rating).toBe(4.2);
    expect(result[result.length - 1].rating).toBe(4.7);
  });

  it('should sort by rating descending', () => {
    const result = sortItems(mockItems, { field: 'rating', order: 'desc' });
    expect(result[0].rating).toBe(4.7);
    expect(result[result.length - 1].rating).toBe(4.2);
  });
});

describe('getUniqueCategories', () => {
  it('should return unique categories sorted alphabetically', () => {
    const result = getUniqueCategories(mockItems);
    expect(result).toEqual(['Electronics', 'Home', 'Outdoors', 'Sports']);
  });

  it('should handle empty array', () => {
    const result = getUniqueCategories([]);
    expect(result).toEqual([]);
  });
});

