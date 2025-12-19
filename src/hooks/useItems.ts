import { useState, useEffect } from 'react';
import type { Item } from '../types/item';
import { fetchItems } from '../utils/api';

interface UseItemsReturn {
  items: Item[];
  loading: boolean;
  error: string | null;
}

/**
 * Custom hook to fetch and manage items data
 */
export const useItems = (): UseItemsReturn => {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadItems = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchItems();
        setItems(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load items');
      } finally {
        setLoading(false);
      }
    };

    loadItems();
  }, []);

  return { items, loading, error };
};

