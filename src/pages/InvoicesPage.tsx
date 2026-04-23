import { EmptyState } from '../components/EmptyState'
import { InvoiceCard } from '../components/InvoiceCard'
import { useInvoices } from '../context/InvoiceContext'

export const InvoicesPage = () => {
  const { filteredInvoices } = useInvoices()

  if (filteredInvoices.length === 0) {
    return (
      <EmptyState
        title="No invoices found"
        body="Create a new invoice or update your status filters to see matching results."
      />
    )
  }

  return (
    <section className="space-y-4" aria-label="Invoice list">
      {filteredInvoices.map((invoice) => (
        <InvoiceCard key={invoice.id} invoice={invoice} />
      ))}
    </section>
  )
}
