import { useEffect, useRef } from 'react'

type DeleteModalProps = {
  invoiceId: string
  isOpen: boolean
  onCancel: () => void
  onConfirm: () => void
}

const getFocusable = (root: HTMLElement): HTMLElement[] => {
  const selector =
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  return Array.from(root.querySelectorAll<HTMLElement>(selector)).filter((node) => !node.hasAttribute('disabled'))
}

export const DeleteModal = ({ invoiceId, isOpen, onCancel, onConfirm }: DeleteModalProps) => {
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isOpen || !dialogRef.current) {
      return
    }

    const dialog = dialogRef.current
    const focusable = getFocusable(dialog)
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    first?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCancel()
      }

      if (event.key === 'Tab' && focusable.length > 0) {
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [isOpen, onCancel])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-30 grid place-items-center bg-slate-950/40 p-4" onClick={onCancel}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-modal-title"
        aria-describedby="delete-modal-desc"
        className="w-full max-w-md rounded-2xl bg-[var(--panel)] p-8 shadow-[var(--shadow)]"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id="delete-modal-title" className="text-2xl font-black text-[var(--text-primary)]">
          Confirm Deletion
        </h2>
        <p id="delete-modal-desc" className="mt-4 text-sm leading-6 text-[var(--text-secondary)]">
          Are you sure you want to delete invoice #{invoiceId}? This action cannot be undone.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-full bg-[var(--surface)] px-4 py-2 text-sm font-bold text-[var(--text-secondary)] transition hover:bg-[var(--surface-hover)]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-full bg-rose-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-rose-700"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}
