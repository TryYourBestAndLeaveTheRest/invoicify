import type { InvoiceStatus } from '../types/invoice'

type StatusBadgeProps = {
  status: InvoiceStatus
}

const statusStyleMap: Record<InvoiceStatus, string> = {
  draft: 'bg-slate-500/16 text-slate-700 dark:text-slate-200',
  pending: 'bg-amber-400/16 text-amber-700 dark:text-amber-300',
  paid: 'bg-emerald-400/16 text-emerald-700 dark:text-emerald-300',
}

export const StatusBadge = ({ status }: StatusBadgeProps) => {
  return (
    <span
      className={`inline-flex min-w-26 items-center justify-center gap-2 rounded-md px-4 py-2 text-xs font-bold tracking-[0.08em] uppercase ${statusStyleMap[status]}`}
    >
      <span className="h-2 w-2 rounded-full bg-current" aria-hidden="true" />
      {status}
    </span>
  )
}
