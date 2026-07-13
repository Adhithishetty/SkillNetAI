import { useEffect } from 'react'
import Button from './Button.jsx'

export default function Modal({ isOpen, onClose, title, icon, children, confirmText = 'Confirm', onConfirm, confirmVariant = 'primary' }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" />

      {/* Modal */}
      <div
        className="relative bg-white rounded-xl shadow-lg border border-border-light p-8 md:p-10 w-full max-w-sm text-center z-10 animate-[fadeIn_0.2s_ease]"
        onClick={(e) => e.stopPropagation()}
      >
        {icon && (
          <div className="text-5xl mb-4">{icon}</div>
        )}
        {title && (
          <h3 className="font-display text-xl font-bold mb-3 text-text-primary">{title}</h3>
        )}
        <div className="text-sm text-text-secondary leading-relaxed mb-6">
          {children}
        </div>
        <div className="flex gap-3 justify-center">
          <Button variant="secondary" size="lg" onClick={onClose}>
            Cancel
          </Button>
          {onConfirm && (
            <Button variant={confirmVariant} size="lg" onClick={onConfirm}>
              {confirmText}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
