import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import type { SortField, SortOrder } from '../types/item';

interface SortControlsProps {
  sortField: SortField;
  sortOrder: SortOrder;
  onSortChange: (field: SortField, order: SortOrder) => void;
}

export const SortControls = ({ sortField, sortOrder, onSortChange }: SortControlsProps) => {
  const handleFieldChange = (field: SortField) => {
    // If clicking the same field, toggle order; otherwise use ascending
    if (field === sortField) {
      onSortChange(field, sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      onSortChange(field, 'asc');
    }
  };

  const getSortIcon = (field: SortField) => {
    if (sortField !== field) {
      return <ArrowUpDown className="w-4 h-4" />;
    }
    return sortOrder === 'asc' 
      ? <ArrowUp className="w-4 h-4" /> 
      : <ArrowDown className="w-4 h-4" />;
  };

  const buttonClass = (field: SortField) => {
    const isActive = sortField === field;
    return `flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
      isActive
        ? 'bg-blue-600 text-white border-blue-600'
        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
    }`;
  };

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm font-medium text-gray-700">Sort by:</span>
      <button
        onClick={() => handleFieldChange('price')}
        className={buttonClass('price')}
        aria-label={`Sort by price ${sortField === 'price' ? (sortOrder === 'asc' ? 'ascending' : 'descending') : ''}`}
        aria-pressed={sortField === 'price'}
      >
        Price
        {getSortIcon('price')}
      </button>
      <button
        onClick={() => handleFieldChange('rating')}
        className={buttonClass('rating')}
        aria-label={`Sort by rating ${sortField === 'rating' ? (sortOrder === 'asc' ? 'ascending' : 'descending') : ''}`}
        aria-pressed={sortField === 'rating'}
      >
        Rating
        {getSortIcon('rating')}
      </button>
    </div>
  );
};

