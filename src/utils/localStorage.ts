const FAVOURITES_KEY = 'bullshark-favourites';

/**
 * Get favourite item IDs from localStorage
 */
export const getFavourites = (): number[] => {
  try {
    const stored = localStorage.getItem(FAVOURITES_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error reading favourites from localStorage:', error);
    return [];
  }
};

/**
 * Save favourite item IDs to localStorage
 */
export const saveFavourites = (favourites: number[]): void => {
  try {
    localStorage.setItem(FAVOURITES_KEY, JSON.stringify(favourites));
  } catch (error) {
    console.error('Error saving favourites to localStorage:', error);
  }
};

/**
 * Toggle favourite status for an item
 */
export const toggleFavourite = (itemId: number): number[] => {
  const favourites = getFavourites();
  const index = favourites.indexOf(itemId);
  
  if (index > -1) {
    // Remove from favourites
    favourites.splice(index, 1);
  } else {
    // Add to favourites
    favourites.push(itemId);
  }
  
  saveFavourites(favourites);
  return favourites;
};

/**
 * Check if an item is favourited
 */
export const isFavourite = (itemId: number): boolean => {
  const favourites = getFavourites();
  return favourites.includes(itemId);
};

