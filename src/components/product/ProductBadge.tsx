'use client';

import React from 'react';

export type BadgeType = 'eco' | 'organic' | 'reusable' | 'recycled';

interface ProductBadgeProps {
  type: BadgeType;
  className?: string;
}

const BADGE_CONFIGS = {
  organic: {
    label: 'Orgaaniline toode',
    borderColor: '#B4BE7B',
    icon: '🌿'
  },
  reusable: {
    label: 'Korduvkasutatav toode',
    borderColor: '#2F4F4F',
    icon: '♻️'
  },
  recycled: {
    label: 'Ümbertöödeldud toode',
    borderColor: '#1E40AF',
    icon: '🔄'
  },
  eco: {
    label: 'Öko toode',
    borderColor: '#4CAF50',
    icon: '🌱'
  }
};

export const ProductBadge = ({ type, className = '' }: ProductBadgeProps) => {
  const config = BADGE_CONFIGS[type];

  return (
    <div
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border ${className}`}
      style={{ borderColor: config.borderColor }}
    >
      <span className="text-sm">{config.icon}</span>
      <span
        className="text-sm font-medium"
        style={{ color: config.borderColor }}
      >
        {config.label}
      </span>
    </div>
  );
};
