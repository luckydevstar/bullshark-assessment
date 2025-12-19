import { Loader2 } from 'lucide-react';

export const LoadingSpinner = () => {
  return (
    <div 
      className="flex flex-col items-center justify-center min-h-[400px]"
      role="status"
      aria-label="Loading items"
    >
      <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
      <p className="mt-4 text-gray-600 text-lg">Loading items...</p>
    </div>
  );
};

