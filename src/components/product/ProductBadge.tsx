'use client';

import React from 'react';

export type BadgeType = 'eco' | 'organic' | 'reusable' | 'recycled';

interface ProductBadgeProps {
  type: BadgeType;
  className?: string;
}

const BADGE_CONFIGS: Record<BadgeType, { label: string }> = {
  organic: {
    label: 'Orgaaniline toode',
  },
  reusable: {
    label: 'Korduvkasutatav toode',
  },
  recycled: {
    label: 'Ümbertöödeldud toode',
  },
  eco: {
    label: 'Öko toode',
  },
};

export const ProductBadge = ({ type, className = '' }: ProductBadgeProps) => {
  const config = BADGE_CONFIGS[type];

  if (!config) {
    return null;
  }

  return (
    <span
      className={`inline-flex items-center rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent ${className}`}
    >
      {config.label}
    </span>
  );
};
