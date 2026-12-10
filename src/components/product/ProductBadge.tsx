'use client'

import React from 'react'
import { getFiUi, isLocalizedMarket } from '@/lib/market'

export type BadgeType = 'eco' | 'organic' | 'reusable' | 'recycled'

interface ProductBadgeProps {
  type: BadgeType
  className?: string
}

const ET_BADGE_LABELS: Record<BadgeType, string> = {
  organic: 'Orgaaniline toode',
  reusable: 'Korduvkasutatav toode',
  recycled: 'Ümbertöödeldud toode',
  eco: 'Öko toode',
}

export const ProductBadge = ({ type, className = '' }: ProductBadgeProps) => {
  if (!ET_BADGE_LABELS[type]) return null

  const localized = isLocalizedMarket()
    ? (getFiUi().product.badgeLabels as Record<string, string> | undefined)?.[type]
    : undefined
  const label = localized || ET_BADGE_LABELS[type]

  return (
    <span
      className={`inline-flex items-center rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent ${className}`}
    >
      {label}
    </span>
  )
}
