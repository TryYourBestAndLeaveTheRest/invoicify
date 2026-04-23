import { Link } from 'react-router-dom'

type EmptyStateProps = {
  title: string
  body: string
}

export const EmptyState = ({ title, body }: EmptyStateProps) => {
  return (
    <section className="rounded-2xl border border-dashed border-[var(--line)] bg-[var(--panel)] px-8 py-16 text-center shadow-[var(--shadow)]">
      <h2 className="text-2xl font-black text-[var(--text-primary)]">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-[var(--text-muted)]">{body}</p>
      <Link
        to="/invoice/new"
        className="mt-8 inline-flex rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-bold text-white transition hover:bg-[var(--accent-strong)]"
      >
        Create New Invoice
      </Link>
    </section>
  )
}
