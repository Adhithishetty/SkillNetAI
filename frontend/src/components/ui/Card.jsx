export default function Card({ children, className = '', hover = true, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`
        bg-surface rounded border border-border-light shadow
        overflow-hidden transition-all duration-300
        ${hover ? 'hover:shadow-hover cursor-pointer' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  )
}
