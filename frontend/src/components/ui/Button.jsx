export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  type = 'button',
  disabled = false,
  fullWidth = false,
  ...props
}) {
  const base =
    'inline-flex items-center gap-2 font-body font-medium cursor-pointer border-none transition-all duration-200 whitespace-nowrap select-none'

  const variants = {
    primary:
      'bg-gradient text-white shadow-btn-primary hover:-translate-y-px hover:shadow-btn-primary-hover',
    secondary:
      'bg-white text-primary border border-solid border-border hover:bg-gradient-soft hover:border-primary hover:-translate-y-px',
    ghost:
      'bg-transparent text-text-secondary hover:bg-surface-2 hover:text-primary',
    danger:
      'bg-transparent text-danger hover:bg-red-50',
  }

  const sizes = {
    sm: 'px-3.5 py-1.5 text-xs rounded-md',
    md: 'px-5 py-2.5 text-sm rounded-sm',
    lg: 'px-8 py-3.5 text-[15px] rounded',
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        ${base}
        ${variants[variant]}
        ${sizes[size]}
        ${fullWidth ? 'w-full justify-center' : ''}
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  )
}
