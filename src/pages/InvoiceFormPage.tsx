import { useNavigate, useParams } from 'react-router-dom'
import { InvoiceForm } from '../components/InvoiceForm'
import { useInvoices } from '../context/InvoiceContext'
import type { Invoice } from '../types/invoice'

export const InvoiceFormPage = () => {
  const navigate = useNavigate()
  const { id = '' } = useParams()
  const { createInvoice, updateInvoice, getInvoiceById } = useInvoices()

  const editingInvoice = id ? getInvoiceById(id) : undefined
  const mode = editingInvoice ? 'edit' : 'create'

  const handleSubmit = (invoice: Invoice) => {
    if (mode === 'edit') {
      updateInvoice(invoice)
      navigate(`/invoice/${invoice.id}`)
      return
    }

    createInvoice(invoice)
    navigate(`/invoice/${invoice.id}`)
  }

  return (
    <section className="pb-8">
      <InvoiceForm
        mode={mode}
        initialInvoice={editingInvoice}
        onCancel={() => navigate(-1)}
        onSubmit={handleSubmit}
      />
    </section>
  )
}
