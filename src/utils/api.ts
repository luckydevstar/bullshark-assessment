import type { Item } from '../types/item';

/**
 * Simulates an API call to fetch items with a delay
 * @param delay - Delay in milliseconds (default: 1000ms)
 * @returns Promise resolving to array of items
 */
export const fetchItems = async (delay: number = 1000): Promise<Item[]> => {
  return new Promise((resolve, reject) => {
    setTimeout(async () => {
      try {
        const response = await fetch('/items.json');
        if (!response.ok) {
          throw new Error('Failed to fetch items');
        }
        const data = await response.json();
        resolve(data);
      } catch (error) {
        reject(error);
      }
    }, delay);
  });
};

