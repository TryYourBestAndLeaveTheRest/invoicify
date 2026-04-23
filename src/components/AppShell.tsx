import { Link, Outlet, useLocation } from 'react-router-dom'
import { useInvoices } from '../context/InvoiceContext'
import { FilterMenu } from './FilterMenu'
import { ThemeToggle } from './ThemeToggle'

export const AppShell = () => {
  const { pathname } = useLocation()
  const { invoices, filter, setFilter } = useInvoices()

  const invoiceLabel = invoices.length === 1 ? '1 invoice' : `${invoices.length} invoices`

  return (
    <div className="min-h-screen bg-[var(--surface)] pb-12">
      <header className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-8 sm:px-6 lg:px-8">
        <div>
          <Link to="/" className="inline-flex items-center gap-2 text-2xl font-black text-[var(--text-primary)]">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--accent)] text-white">I</span>
            Invoicify
          </Link>
          <p className="mt-1 text-sm text-[var(--text-muted)]">{invoiceLabel}</p>
        </div>

        <div className="flex items-center gap-2">
          {pathname === '/' ? <FilterMenu value={filter} onChange={setFilter} /> : null}
          <ThemeToggle />
          <Link
            to="/invoice/new"
            className="rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-bold text-white transition hover:bg-[var(--accent-strong)]"
          >
            + New Invoice
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <Outlet />
      </main>
    </div>
  )
}
