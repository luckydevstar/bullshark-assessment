import { useState, useEffect } from 'react';
import { getFavourites, toggleFavourite as toggleFavouriteUtil } from '../utils/localStorage';

/**
 * Custom hook to manage favourite items with localStorage persistence
 */
export const useFavourites = () => {
  const [favourites, setFavourites] = useState<number[]>([]);

  // Load favourites from localStorage on mount
  useEffect(() => {
    setFavourites(getFavourites());
  }, []);

  const toggleFavourite = (itemId: number) => {
    const updated = toggleFavouriteUtil(itemId);
    setFavourites(updated);
  };

  const isFavourite = (itemId: number): boolean => {
    return favourites.includes(itemId);
  };

  return {
    favourites,
    toggleFavourite,
    isFavourite,
  };
};

