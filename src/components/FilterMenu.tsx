import { useState } from 'react'
import type { InvoiceFilter } from '../context/InvoiceContext'

type FilterMenuProps = {
  value: InvoiceFilter
  onChange: (next: InvoiceFilter) => void
}

export const FilterMenu = ({ value, onChange }: FilterMenuProps) => {
  const [isOpen, setIsOpen] = useState(false)

  const updateOne = (key: keyof InvoiceFilter) => {
    const next = { ...value, [key]: !value[key] }
    onChange(next)
  }

  const setAll = (checked: boolean) => {
    onChange({ draft: checked, pending: checked, paid: checked })
  }

  const allChecked = value.draft && value.pending && value.paid

  return (
    <div className="relative">
      <button
        type="button"
        className="rounded-lg px-3 py-2 text-sm font-semibold text-[var(--text-primary)] transition hover:bg-[var(--surface-hover)]"
        onClick={() => setIsOpen((open) => !open)}
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        Filter by status
      </button>

      {isOpen && (
        <div className="absolute right-0 z-10 mt-2 w-56 rounded-xl border border-[var(--line)] bg-[var(--panel)] p-4 shadow-[var(--shadow)]">
          <label className="mb-3 flex cursor-pointer items-center gap-2 text-sm text-[var(--text-primary)]">
            <input
              type="checkbox"
              className="h-4 w-4 accent-[var(--accent)]"
              checked={allChecked}
              onChange={(event) => setAll(event.target.checked)}
            />
            All
          </label>
          {(['draft', 'pending', 'paid'] as const).map((status) => (
            <label key={status} className="mb-2 flex cursor-pointer items-center gap-2 text-sm text-[var(--text-primary)]">
              <input
                type="checkbox"
                className="h-4 w-4 accent-[var(--accent)]"
                checked={value[status]}
                onChange={() => updateOne(status)}
              />
              {status[0].toUpperCase() + status.slice(1)}
            </label>
          ))}
        </div>
      )}
    </div>
  )
}
