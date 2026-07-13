export default function Badge({ children, type = 'primary', className = '' }) {
  const base =
    'inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold tracking-wider uppercase'

  const types = {
    ongoing:
      'bg-emerald-50 text-success border border-green-200',
    completed:
      'bg-slate-100 text-text-muted border border-border',
    primary:
      'bg-indigo-50 text-primary border border-indigo-200',
    match:
      'bg-gradient text-white',
  }

  return (
    <span className={`${base} ${types[type] || types.primary} ${className}`}>
      {children}
    </span>
  )
}
