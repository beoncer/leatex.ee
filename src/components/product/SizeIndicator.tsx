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
    <div className={`flex flex-wrap gap-1.5 ${className}`}>
      {visibleSizes.map((size, index) => (
        <div
          key={index}
          className="rounded-md border border-line bg-canvas px-2 py-1 text-xs text-ink-soft"
          title={size}
        >
          {size}
        </div>
      ))}
      {remainingCount > 0 && (
        <div className="flex items-center justify-center rounded-md border border-line bg-accent-soft px-2 py-1 text-xs text-accent">
          +{remainingCount}
        </div>
      )}
    </div>
  );
}
