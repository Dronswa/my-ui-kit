import type { CSSProperties } from 'react'
import './Skeleton.css'

export type SkeletonVariant = 'text' | 'circular' | 'rectangular'
export type SkeletonAnimation = 'pulse' | 'wave' | 'none'

export interface SkeletonProps {
  variant?: SkeletonVariant
  width?: number | string
  height?: number | string
  animation?: SkeletonAnimation
  className?: string
}

export function Skeleton({
  variant = 'text',
  width,
  height,
  animation = 'pulse',
  className = '',
}: SkeletonProps) {
  const style: CSSProperties = {
    width: width ?? (variant === 'text' ? '100%' : undefined),
    height: height ?? (variant === 'text' ? '1em' : undefined),
  }

  return (
    <span
      className={[
        'ui-skeleton',
        `ui-skeleton--${variant}`,
        `ui-skeleton--${animation}`,
        className,
      ].filter(Boolean).join(' ')}
      style={style}
      aria-hidden="true"
    />
  )
}

export interface SkeletonCardProps {
  className?: string
}

export function SkeletonCard({ className = '' }: SkeletonCardProps) {
  return (
    <div className={`ui-skeleton-card ${className}`}>
      <Skeleton variant="rectangular" width="100%" height={160} />

      <div className="ui-skeleton-card__content">
        <Skeleton variant="text" width="65%" height={20} />
        <Skeleton variant="text" width="100%" />
        <Skeleton variant="text" width="85%" />

        <div className="ui-skeleton-card__footer">
          <Skeleton variant="circular" width={36} height={36} />

          <div className="ui-skeleton-card__author">
            <Skeleton variant="text" width={100} height={12} />
            <Skeleton variant="text" width={70} height={10} />
          </div>
        </div>
      </div>
    </div>
  )
}