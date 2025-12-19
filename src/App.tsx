import { useState, useMemo, useEffect } from 'react';
import type { SortField, SortOrder } from './types/item';
import { useItems } from './hooks/useItems';
import { useFavourites } from './hooks/useFavourites';
import { useDebounce } from './hooks/useDebounce';
import { filterBySearch, filterByCategory, filterByFavourites, sortItems, getUniqueCategories } from './utils/filters';
import { LoadingSpinner } from './components/LoadingSpinner';
import { EmptyState } from './components/EmptyState';
import { SearchBar } from './components/SearchBar';
import { CategoryFilter } from './components/CategoryFilter';
import { SortControls } from './components/SortControls';
import { ItemCard } from './components/ItemCard';
import { Pagination } from './components/Pagination';
import { Star } from 'lucide-react';

const App = () => {
  // Fetch items and manage favourites
  const { items, loading, error } = useItems();
  const { favourites, toggleFavourite, isFavourite } = useFavourites();

  // Filter and sort state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortField, setSortField] = useState<SortField>('price');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
  const [showFavouritesOnly, setShowFavouritesOnly] = useState(false);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Debounce search query for performance
  const debouncedSearchQuery = useDebounce(searchQuery, 300);

  // Get unique categories from items
  const categories = useMemo(() => getUniqueCategories(items), [items]);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearchQuery, selectedCategory, showFavouritesOnly, sortField, sortOrder]);

  // Apply filters and sorting
  const filteredAndSortedItems = useMemo(() => {
    let result = items;

    // Apply search filter
    result = filterBySearch(result, debouncedSearchQuery);

    // Apply category filter
    result = filterByCategory(result, selectedCategory);

    // Apply favourites filter
    if (showFavouritesOnly) {
      result = filterByFavourites(result, favourites);
    }

    // Apply sorting
    result = sortItems(result, { field: sortField, order: sortOrder });

    return result;
  }, [items, debouncedSearchQuery, selectedCategory, showFavouritesOnly, favourites, sortField, sortOrder]);

  // Pagination calculations
  const totalPages = Math.ceil(filteredAndSortedItems.length / itemsPerPage);
  const paginatedItems = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredAndSortedItems.slice(startIndex, endIndex);
  }, [filteredAndSortedItems, currentPage, itemsPerPage]);

  // Handle sort change
  const handleSortChange = (field: SortField, order: SortOrder) => {
    setSortField(field);
    setSortOrder(order);
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <LoadingSpinner />
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <EmptyState type="error" message={error} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Product Catalog</h1>
          <p className="text-gray-600">Browse and filter our collection of products</p>
        </header>

        {/* Filters Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="space-y-4">
            {/* Search Bar */}
            <SearchBar 
              value={searchQuery} 
              onChange={setSearchQuery}
              placeholder="Search by product name..."
            />

            {/* Filters Row */}
            <div className="flex flex-wrap items-center gap-4">
              <CategoryFilter
                categories={categories}
                selectedCategory={selectedCategory}
                onChange={setSelectedCategory}
              />

              <SortControls
                sortField={sortField}
                sortOrder={sortOrder}
                onSortChange={handleSortChange}
              />

              {/* Show Favourites Toggle */}
              <button
                onClick={() => setShowFavouritesOnly(!showFavouritesOnly)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  showFavouritesOnly
                    ? 'bg-yellow-100 text-yellow-800 border-yellow-300'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                }`}
                aria-label="Toggle show favourites only"
                aria-pressed={showFavouritesOnly}
              >
                <Star className={`w-5 h-5 ${showFavouritesOnly ? 'fill-yellow-500 text-yellow-500' : ''}`} />
                Favourites Only
              </button>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-4">
          <p className="text-gray-600">
            Showing <span className="font-semibold">{filteredAndSortedItems.length}</span> {filteredAndSortedItems.length === 1 ? 'item' : 'items'}
          </p>
        </div>

        {/* Items Grid */}
        {filteredAndSortedItems.length === 0 ? (
          <EmptyState 
            type={showFavouritesOnly ? 'no-favourites' : 'no-results'} 
          />
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {paginatedItems.map((item) => (
                <ItemCard
                  key={item.id}
                  item={item}
                  isFavourite={isFavourite(item.id)}
                  onToggleFavourite={toggleFavourite}
                />
              ))}
            </div>
            
            {/* Pagination */}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              itemsPerPage={itemsPerPage}
              totalItems={filteredAndSortedItems.length}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default App;