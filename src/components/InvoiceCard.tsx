import { Link } from 'react-router-dom'
import type { Invoice } from '../types/invoice'
import { formatCurrency, formatDate } from '../utils/format'
import { StatusBadge } from './StatusBadge'

type InvoiceCardProps = {
  invoice: Invoice
}

export const InvoiceCard = ({ invoice }: InvoiceCardProps) => {
  return (
    <Link
      to={`/invoice/${invoice.id}`}
      className="group grid items-center gap-4 rounded-2xl border border-transparent bg-[var(--panel)] px-5 py-5 shadow-[var(--shadow)] transition hover:border-[var(--accent)] hover:bg-[var(--surface-hover)] md:grid-cols-[auto_1fr_auto_auto_auto]"
    >
      <p className="text-sm font-bold tracking-[0.08em] text-[var(--text-primary)]">
        <span className="text-[var(--text-muted)]">#</span>
        {invoice.id}
      </p>
      <p className="text-sm text-[var(--text-muted)]">Due {formatDate(invoice.paymentDue)}</p>
      <p className="text-sm text-[var(--text-secondary)]">{invoice.clientName}</p>
      <p className="text-base font-extrabold text-[var(--text-primary)]">{formatCurrency(invoice.total)}</p>
      <StatusBadge status={invoice.status} />
    </Link>
  )
}
