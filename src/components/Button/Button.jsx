import React from 'react';

/**
 * Reusable Button component
 * @param {'primary'|'outline'|'ghost'|'danger'|'gradient'} variant
 * @param {'sm'|'base'|'lg'} size
 * @param {boolean} icon    – icon-only button
 * @param {boolean} block   – full width
 * @param {boolean} loading – loading spinner state
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'base',
  icon = false,
  block = false,
  loading = false,
  disabled = false,
  onClick,
  className = '',
  ...rest
}) {
  const classes = [
    'btn',
    `btn--${variant}`,
    size !== 'base' && `btn--${size}`,
    icon && 'btn--icon',
    block && 'btn--block',
    loading && 'btn--loading',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      className={classes}
      disabled={disabled || loading}
      onClick={onClick}
      {...rest}
    >
      {children}
    </button>
  );
}
