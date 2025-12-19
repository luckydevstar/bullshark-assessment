import { PackageOpen, Search, Star } from 'lucide-react';

interface EmptyStateProps {
  type: 'no-results' | 'no-favourites' | 'error';
  message?: string;
}

export const EmptyState = ({ type, message }: EmptyStateProps) => {
  const getContent = () => {
    switch (type) {
      case 'no-results':
        return {
          icon: <Search className="w-16 h-16 text-gray-400" />,
          title: 'No items found',
          description: message || 'Try adjusting your search or filters to find what you\'re looking for.',
        };
      case 'no-favourites':
        return {
          icon: <Star className="w-16 h-16 text-gray-400" />,
          title: 'No favourites yet',
          description: 'Start adding items to your favourites by clicking the star icon.',
        };
      case 'error':
        return {
          icon: <PackageOpen className="w-16 h-16 text-red-400" />,
          title: 'Something went wrong',
          description: message || 'Failed to load items. Please try again later.',
        };
      default:
        return {
          icon: <PackageOpen className="w-16 h-16 text-gray-400" />,
          title: 'No items',
          description: 'No items available at the moment.',
        };
    }
  };

  const content = getContent();

  return (
    <div 
      className="flex flex-col items-center justify-center min-h-[400px] px-4"
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-col items-center text-center max-w-md">
        {content.icon}
        <h2 className="mt-4 text-xl font-semibold text-gray-900">
          {content.title}
        </h2>
        <p className="mt-2 text-gray-600">
          {content.description}
        </p>
      </div>
    </div>
  );
};

