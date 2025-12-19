import { Star } from 'lucide-react';
import type { Item } from '../types/item';

interface ItemCardProps {
  item: Item;
  isFavourite: boolean;
  onToggleFavourite: (itemId: number) => void;
}

export const ItemCard = ({ item, isFavourite, onToggleFavourite }: ItemCardProps) => {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 p-6 border border-gray-200">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            {item.name}
          </h3>
          <span className="inline-block px-3 py-1 text-sm font-medium text-blue-700 bg-blue-100 rounded-full">
            {item.category}
          </span>
        </div>
        <button
          onClick={() => onToggleFavourite(item.id)}
          className="ml-3 p-2 rounded-full hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          aria-label={isFavourite ? `Remove ${item.name} from favourites` : `Add ${item.name} to favourites`}
          aria-pressed={isFavourite}
        >
          <Star
            className={`w-6 h-6 transition-colors ${
              isFavourite 
                ? 'fill-yellow-400 text-yellow-400' 
                : 'text-gray-400 hover:text-yellow-400'
            }`}
          />
        </button>
      </div>

      <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-200">
        <div className="flex items-center">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
          <span className="text-sm font-medium text-gray-700">
            {item.rating.toFixed(1)}
          </span>
        </div>
        <div className="text-xl font-bold text-gray-900">
          ${item.price.toFixed(2)}
        </div>
      </div>
    </div>
  );
};

