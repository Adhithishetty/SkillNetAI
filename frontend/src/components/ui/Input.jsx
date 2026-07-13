export default function Input({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  className = '',
  as = 'input',
  rows = 4,
  children,
  ...props
}) {
  const inputClass = `
    w-full px-3.5 py-[11px] border-[1.5px] border-border rounded-sm
    font-body text-sm text-text-primary bg-white outline-none
    transition-all duration-200
    focus:border-primary focus:shadow-[0_0_0_3px_rgba(79,70,229,0.1)]
  `

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label className="text-[13px] font-medium text-text-secondary tracking-wide">
          {label}
        </label>
      )}
      {as === 'textarea' ? (
        <textarea
          rows={rows}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`${inputClass} resize-y min-h-[100px]`}
          {...props}
        />
      ) : as === 'select' ? (
        <select
          value={value}
          onChange={onChange}
          className={inputClass}
          {...props}
        >
          {children}
        </select>
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={inputClass}
          {...props}
        />
      )}
    </div>
  )
}
