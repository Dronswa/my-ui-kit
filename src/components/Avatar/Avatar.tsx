import { useState } from 'react'
import type { ImgHTMLAttributes } from 'react'
import './Avatar.css'

type AvatarSize = 'sm' | 'md' | 'lg'

interface AvatarProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src?: string
  alt?: string
  name?: string
  size?: AvatarSize
}

export function Avatar({
  src,
  alt,
  name,
  size = 'md',
  className = '',
  onError,
  ...props
}: AvatarProps) {
  const [imageError, setImageError] = useState(false)

  const initials = name
    ?.trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()

  const avatarLabel = alt ?? name ?? 'User avatar'
  const showImage = Boolean(src) && !imageError

  const avatarClasses = [
    'ui-avatar',
    `ui-avatar--${size}`,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  if (showImage) {
    return (
      <img
        {...props}
        src={src}
        alt={avatarLabel}
        className={avatarClasses}
        onError={(event) => {
          setImageError(true)
          onError?.(event)
        }}
      />
    )
  }

  return (
    <span
      className={avatarClasses}
      role={avatarLabel ? 'img' : undefined}
      aria-label={avatarLabel || undefined}
      aria-hidden={!avatarLabel}
    >
      {initials || '?'}
    </span>
  )
}