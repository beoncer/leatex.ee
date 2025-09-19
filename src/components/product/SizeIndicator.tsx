'use client';

interface SizeIndicatorProps {
  sizes: string[];
  maxVisible?: number;
  className?: string;
}

export default function SizeIndicator({ 
  sizes, 
  maxVisible = 3, 
  className = '' 
}: SizeIndicatorProps) {
  if (!sizes || sizes.length === 0) {
    return null;
  }

  const visibleSizes = sizes.slice(0, maxVisible);
  const remainingCount = sizes.length - maxVisible;

  return (
    <div className={`flex gap-1 flex-wrap ${className}`}>
      {visibleSizes.map((size, index) => (
        <div
          key={index}
          className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md border border-gray-200 shadow-sm"
          title={size}
        >
          {size}
        </div>
      ))}
      {remainingCount > 0 && (
        <div className="px-2 py-1 bg-gray-200 text-gray-600 text-xs rounded-md border border-gray-300 flex items-center justify-center">
          +{remainingCount}
        </div>
      )}
    </div>
  );
}
