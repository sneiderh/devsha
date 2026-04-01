import { forwardRef } from 'react'

/**
 * @param {'primary'|'secondary'|'icon'} variant
 * @param {'sm'|'md'|'lg'} size
 */
const Button = forwardRef(function Button(
  {
    children,
    variant = 'primary',
    size = 'md',
    disabled = false,
    loading = false,
    className = '',
    onClick,
    type = 'button',
    ...rest
  },
  ref
) {
  const base =
    'inline-flex items-center justify-center gap-2 font-semibold rounded-lg cursor-pointer select-none transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none no-transition'

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-7 py-3 text-base',
    lg: 'px-9 py-4 text-lg',
  }

  const variants = {
    primary: 'text-white',
    secondary: 'bg-transparent',
    icon: 'p-2 rounded-full bg-transparent',
  }

  const inlineStyles = {
    primary: {
      background: 'var(--accent-red)',
      boxShadow: '0 0 0 rgba(255,0,110,0)',
    },
    secondary: {
      border: '2px solid var(--accent-red)',
      color: 'var(--accent-red)',
    },
    icon: {
      color: 'var(--accent-red)',
    },
  }

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`${base} ${sizes[size] ?? sizes.md} ${variants[variant]} ${className}`}
      style={inlineStyles[variant]}
      onMouseEnter={e => {
        if (disabled || loading) return
        if (variant === 'primary') {
          e.currentTarget.style.filter = 'brightness(1.2)'
          e.currentTarget.style.transform = 'scale(1.05)'
          e.currentTarget.style.boxShadow =
            '0 0 20px rgba(255,0,110,0.6), 0 0 40px rgba(255,0,110,0.3)'
        }
        if (variant === 'secondary') {
          e.currentTarget.style.background = 'var(--accent-red)'
          e.currentTarget.style.color = '#ffffff'
          e.currentTarget.style.boxShadow =
            '0 0 16px rgba(255,0,110,0.5)'
        }
        if (variant === 'icon') {
          e.currentTarget.style.background = 'rgba(255,0,110,0.15)'
          e.currentTarget.style.boxShadow =
            '0 0 12px rgba(255,0,110,0.4)'
        }
      }}
      onMouseLeave={e => {
        if (variant === 'primary') {
          e.currentTarget.style.filter = ''
          e.currentTarget.style.transform = ''
          e.currentTarget.style.boxShadow = '0 0 0 rgba(255,0,110,0)'
        }
        if (variant === 'secondary') {
          e.currentTarget.style.background = 'transparent'
          e.currentTarget.style.color = 'var(--accent-red)'
          e.currentTarget.style.boxShadow = 'none'
        }
        if (variant === 'icon') {
          e.currentTarget.style.background = 'transparent'
          e.currentTarget.style.boxShadow = 'none'
        }
      }}
      {...rest}
    >
      {loading ? (
        <>
          <span
            className="w-4 h-4 rounded-full border-2 border-transparent border-t-white animate-spin"
            aria-hidden="true"
          />
          <span>Loading…</span>
        </>
      ) : (
        children
      )}
    </button>
  )
})

export default Button
