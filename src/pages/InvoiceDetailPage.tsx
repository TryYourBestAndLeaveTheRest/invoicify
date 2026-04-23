import { Link, useNavigate, useParams } from 'react-router-dom'
import { DeleteModal } from '../components/DeleteModal'
import { StatusBadge } from '../components/StatusBadge'
import { useInvoices } from '../context/InvoiceContext'
import { formatCurrency, formatDate } from '../utils/format'
import { useState } from 'react'

export const InvoiceDetailPage = () => {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const { getInvoiceById, deleteInvoice, markInvoiceAsPaid } = useInvoices()
  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false)

  const invoice = getInvoiceById(id)

  if (!invoice) {
    return (
      <section className="rounded-2xl bg-[var(--panel)] p-6 shadow-[var(--shadow)]">
        <p className="text-[var(--text-secondary)]">Invoice was not found.</p>
        <Link to="/" className="mt-4 inline-block text-sm font-bold text-[var(--accent)] hover:underline">
          Back to invoices
        </Link>
      </section>
    )
  }

  const handleDelete = () => {
    deleteInvoice(invoice.id)
    setDeleteModalOpen(false)
    navigate('/')
  }

  return (
    <section className="space-y-4">
      <Link to="/" className="inline-block text-sm font-bold text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]">
        ← Go back
      </Link>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[var(--panel)] p-4 shadow-[var(--shadow)]">
        <div className="flex items-center gap-3">
          <p className="text-sm text-[var(--text-secondary)]">Status</p>
          <StatusBadge status={invoice.status} />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {invoice.status !== 'paid' ? (
            <Link
              to={`/invoice/${invoice.id}/edit`}
              className="rounded-full bg-[var(--surface)] px-4 py-2 text-sm font-bold text-[var(--text-secondary)] transition hover:bg-[var(--surface-hover)]"
            >
              Edit
            </Link>
          ) : null}
          <button
            type="button"
            onClick={() => setDeleteModalOpen(true)}
            className="rounded-full bg-rose-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-rose-700"
          >
            Delete
          </button>
          {invoice.status === 'pending' ? (
            <button
              type="button"
              onClick={() => markInvoiceAsPaid(invoice.id)}
              className="rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-bold text-white transition hover:bg-[var(--accent-strong)]"
            >
              Mark as Paid
            </button>
          ) : null}
        </div>
      </div>

      <article className="rounded-2xl bg-[var(--panel)] p-6 shadow-[var(--shadow)]">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--line)] pb-6">
          <div>
            <h1 className="text-2xl font-black text-[var(--text-primary)]">
              <span className="text-[var(--text-muted)]">#</span>
              {invoice.id}
            </h1>
            <p className="text-sm text-[var(--text-secondary)]">{invoice.description}</p>
          </div>
          <address className="not-italic text-right text-sm text-[var(--text-muted)]">
            <p>{invoice.senderAddress.street}</p>
            <p>{invoice.senderAddress.city}</p>
            <p>{invoice.senderAddress.postCode}</p>
            <p>{invoice.senderAddress.country}</p>
          </address>
        </div>

        <div className="mt-6 grid gap-6 text-sm md:grid-cols-3">
          <div>
            <p className="text-[var(--text-muted)]">Invoice Date</p>
            <p className="mt-1 font-bold text-[var(--text-primary)]">{formatDate(invoice.createdAt)}</p>
            <p className="mt-4 text-[var(--text-muted)]">Payment Due</p>
            <p className="mt-1 font-bold text-[var(--text-primary)]">{formatDate(invoice.paymentDue)}</p>
          </div>
          <div>
            <p className="text-[var(--text-muted)]">Bill To</p>
            <p className="mt-1 font-bold text-[var(--text-primary)]">{invoice.clientName}</p>
            <p className="text-[var(--text-secondary)]">{invoice.clientAddress.street}</p>
            <p className="text-[var(--text-secondary)]">{invoice.clientAddress.city}</p>
            <p className="text-[var(--text-secondary)]">{invoice.clientAddress.postCode}</p>
            <p className="text-[var(--text-secondary)]">{invoice.clientAddress.country}</p>
          </div>
          <div>
            <p className="text-[var(--text-muted)]">Sent to</p>
            <p className="mt-1 font-bold text-[var(--text-primary)]">{invoice.clientEmail}</p>
          </div>
        </div>

        <div className="mt-6 overflow-x-auto rounded-xl bg-[var(--surface)] p-4">
          <table className="w-full min-w-96 border-separate border-spacing-y-3 text-sm">
            <thead>
              <tr className="text-left text-[var(--text-muted)]">
                <th>Item Name</th>
                <th>Qty.</th>
                <th>Price</th>
                <th className="text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item) => (
                <tr key={item.id} className="text-[var(--text-secondary)]">
                  <td className="font-semibold text-[var(--text-primary)]">{item.name}</td>
                  <td>{item.quantity}</td>
                  <td>{formatCurrency(item.price)}</td>
                  <td className="text-right font-bold text-[var(--text-primary)]">{formatCurrency(item.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 rounded-xl bg-slate-900 px-4 py-5 text-white">
          <p className="text-sm opacity-80">Amount Due</p>
          <p className="text-3xl font-black">{formatCurrency(invoice.total)}</p>
        </div>
      </article>

      <DeleteModal
        invoiceId={invoice.id}
        isOpen={isDeleteModalOpen}
        onCancel={() => setDeleteModalOpen(false)}
        onConfirm={handleDelete}
      />
    </section>
  )
}
