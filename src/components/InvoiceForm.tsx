import { useMemo, useState } from 'react'
import type { Address, Invoice, InvoiceFormErrors, InvoiceFormValues, InvoiceItem, InvoiceStatus } from '../types/invoice'
import { calculateDueDate } from '../utils/format'
import { hasFormErrors, validateInvoiceForm } from '../utils/validation'

type InvoiceFormProps = {
  mode: 'create' | 'edit'
  initialInvoice?: Invoice
  onCancel: () => void
  onSubmit: (invoice: Invoice) => void
}

const createItem = (): InvoiceItem => ({
  id: crypto.randomUUID(),
  name: '',
  quantity: 1,
  price: 1,
  total: 1,
})

const emptyAddress: Address = {
  street: '',
  city: '',
  postCode: '',
  country: '',
}

const getInitialValues = (initialInvoice?: Invoice): InvoiceFormValues => {
  if (initialInvoice) {
    return {
      createdAt: initialInvoice.createdAt,
      description: initialInvoice.description,
      paymentTerms: initialInvoice.paymentTerms,
      clientName: initialInvoice.clientName,
      clientEmail: initialInvoice.clientEmail,
      senderAddress: initialInvoice.senderAddress,
      clientAddress: initialInvoice.clientAddress,
      items: initialInvoice.items,
      status: initialInvoice.status,
    }
  }

  return {
    createdAt: new Date().toISOString().slice(0, 10),
    description: '',
    paymentTerms: 30,
    clientName: '',
    clientEmail: '',
    senderAddress: emptyAddress,
    clientAddress: emptyAddress,
    items: [createItem()],
    status: 'pending',
  }
}

const fieldClass = (hasError: boolean): string =>
  `mt-1 w-full rounded-xl border px-3 py-2 text-sm outline-none transition ${
    hasError
      ? 'border-rose-500 bg-rose-100/30 focus:border-rose-600'
      : 'border-[var(--line)] bg-[var(--panel-soft)] text-[var(--text-primary)] hover:border-[var(--accent-soft)] focus:border-[var(--accent)]'
  }`

export const InvoiceForm = ({ mode, initialInvoice, onCancel, onSubmit }: InvoiceFormProps) => {
  const [values, setValues] = useState<InvoiceFormValues>(() => getInitialValues(initialInvoice))
  const [errors, setErrors] = useState<InvoiceFormErrors>({})

  const total = useMemo(
    () => values.items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [values.items],
  )

  const setTopField = <K extends keyof InvoiceFormValues>(field: K, value: InvoiceFormValues[K]) => {
    setValues((previous) => ({ ...previous, [field]: value }))
  }

  const setAddress = (key: 'senderAddress' | 'clientAddress', field: keyof Address, value: string) => {
    setValues((previous) => ({
      ...previous,
      [key]: {
        ...previous[key],
        [field]: value,
      },
    }))
  }

  const setItem = (itemId: string, field: keyof InvoiceItem, value: string | number) => {
    setValues((previous) => ({
      ...previous,
      items: previous.items.map((item) => {
        if (item.id !== itemId) return item
        const nextItem = { ...item, [field]: value }
        return {
          ...nextItem,
          total: nextItem.quantity * nextItem.price,
        }
      }),
    }))
  }

  const removeItem = (itemId: string) => {
    setValues((previous) => ({
      ...previous,
      items: previous.items.filter((item) => item.id !== itemId),
    }))
  }

  const addItem = () => {
    setValues((previous) => ({
      ...previous,
      items: [...previous.items, createItem()],
    }))
  }

  const submit = (status: InvoiceStatus) => {
    const nextValues: InvoiceFormValues = {
      ...values,
      status,
      items: values.items.map((item) => ({
        ...item,
        total: item.quantity * item.price,
      })),
    }

    if (status !== 'draft') {
      const nextErrors = validateInvoiceForm(nextValues)
      setErrors(nextErrors)

      if (hasFormErrors(nextErrors)) {
        return
      }
    } else {
      setErrors({})
    }

    const invoice: Invoice = {
      id: initialInvoice?.id ?? crypto.randomUUID().slice(0, 6).toUpperCase(),
      createdAt: nextValues.createdAt,
      paymentDue: calculateDueDate(nextValues.createdAt, nextValues.paymentTerms),
      description: nextValues.description,
      paymentTerms: nextValues.paymentTerms,
      clientName: nextValues.clientName,
      clientEmail: nextValues.clientEmail,
      status: nextValues.status,
      senderAddress: nextValues.senderAddress,
      clientAddress: nextValues.clientAddress,
      items: nextValues.items,
      total,
    }

    onSubmit(invoice)
  }

  return (
    <form
      className="space-y-8 rounded-2xl bg-[var(--panel)] px-5 py-6 shadow-[var(--shadow)] sm:px-8"
      onSubmit={(event) => event.preventDefault()}
    >
      <h1 className="text-2xl font-black text-[var(--text-primary)]">
        {mode === 'create' ? 'New Invoice' : `Edit #${initialInvoice?.id}`}
      </h1>

      <section>
        <h2 className="text-sm font-bold text-[var(--accent)]">Bill From</h2>
        {errors.senderAddress ? <p className="mt-2 text-xs text-rose-500">{errors.senderAddress}</p> : null}
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <label className="text-sm text-[var(--text-muted)]">Street Address
            <input className={fieldClass(Boolean(errors.senderAddress))} value={values.senderAddress.street} onChange={(event) => setAddress('senderAddress', 'street', event.target.value)} />
          </label>
          <label className="text-sm text-[var(--text-muted)]">City
            <input className={fieldClass(Boolean(errors.senderAddress))} value={values.senderAddress.city} onChange={(event) => setAddress('senderAddress', 'city', event.target.value)} />
          </label>
          <label className="text-sm text-[var(--text-muted)]">Post Code
            <input className={fieldClass(Boolean(errors.senderAddress))} value={values.senderAddress.postCode} onChange={(event) => setAddress('senderAddress', 'postCode', event.target.value)} />
          </label>
          <label className="text-sm text-[var(--text-muted)]">Country
            <input className={fieldClass(Boolean(errors.senderAddress))} value={values.senderAddress.country} onChange={(event) => setAddress('senderAddress', 'country', event.target.value)} />
          </label>
        </div>
      </section>

      <section>
        <h2 className="text-sm font-bold text-[var(--accent)]">Bill To</h2>
        {errors.clientAddress ? <p className="mt-2 text-xs text-rose-500">{errors.clientAddress}</p> : null}
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <label className="text-sm text-[var(--text-muted)]">Client Name
            <input className={fieldClass(Boolean(errors.clientName))} value={values.clientName} onChange={(event) => setTopField('clientName', event.target.value)} />
            {errors.clientName ? <span className="text-xs text-rose-500">{errors.clientName}</span> : null}
          </label>
          <label className="text-sm text-[var(--text-muted)]">Client Email
            <input type="email" className={fieldClass(Boolean(errors.clientEmail))} value={values.clientEmail} onChange={(event) => setTopField('clientEmail', event.target.value)} />
            {errors.clientEmail ? <span className="text-xs text-rose-500">{errors.clientEmail}</span> : null}
          </label>
          <label className="text-sm text-[var(--text-muted)]">Street Address
            <input className={fieldClass(Boolean(errors.clientAddress))} value={values.clientAddress.street} onChange={(event) => setAddress('clientAddress', 'street', event.target.value)} />
          </label>
          <label className="text-sm text-[var(--text-muted)]">City
            <input className={fieldClass(Boolean(errors.clientAddress))} value={values.clientAddress.city} onChange={(event) => setAddress('clientAddress', 'city', event.target.value)} />
          </label>
          <label className="text-sm text-[var(--text-muted)]">Post Code
            <input className={fieldClass(Boolean(errors.clientAddress))} value={values.clientAddress.postCode} onChange={(event) => setAddress('clientAddress', 'postCode', event.target.value)} />
          </label>
          <label className="text-sm text-[var(--text-muted)]">Country
            <input className={fieldClass(Boolean(errors.clientAddress))} value={values.clientAddress.country} onChange={(event) => setAddress('clientAddress', 'country', event.target.value)} />
          </label>
        </div>
      </section>

      <section className="grid gap-3 md:grid-cols-3">
        <label className="text-sm text-[var(--text-muted)]">Invoice Date
          <input type="date" className={fieldClass(Boolean(errors.createdAt))} value={values.createdAt} onChange={(event) => setTopField('createdAt', event.target.value)} />
          {errors.createdAt ? <span className="text-xs text-rose-500">{errors.createdAt}</span> : null}
        </label>
        <label className="text-sm text-[var(--text-muted)]">Payment Terms (days)
          <input type="number" className={fieldClass(Boolean(errors.paymentTerms))} value={values.paymentTerms} onChange={(event) => setTopField('paymentTerms', Number(event.target.value))} />
          {errors.paymentTerms ? <span className="text-xs text-rose-500">{errors.paymentTerms}</span> : null}
        </label>
        <label className="text-sm text-[var(--text-muted)]">Project Description
          <input className={fieldClass(Boolean(errors.description))} value={values.description} onChange={(event) => setTopField('description', event.target.value)} />
          {errors.description ? <span className="text-xs text-rose-500">{errors.description}</span> : null}
        </label>
      </section>

      <section>
        <h2 className="text-lg font-bold text-[var(--text-primary)]">Item List</h2>
        {errors.items ? <p className="mt-2 text-xs text-rose-500">{errors.items}</p> : null}
        <div className="mt-4 space-y-4">
          {values.items.map((item) => {
            const itemError = errors.itemErrors?.[item.id]
            return (
              <div key={item.id} className="grid gap-2 rounded-xl border border-[var(--line)] p-3 md:grid-cols-[2fr_1fr_1fr_1fr_auto]">
                <label className="text-sm text-[var(--text-muted)]">Item Name
                  <input className={fieldClass(Boolean(itemError?.name))} value={item.name} onChange={(event) => setItem(item.id, 'name', event.target.value)} />
                  {itemError?.name ? <span className="text-xs text-rose-500">{itemError.name}</span> : null}
                </label>
                <label className="text-sm text-[var(--text-muted)]">Qty
                  <input type="number" className={fieldClass(Boolean(itemError?.quantity))} value={item.quantity} onChange={(event) => setItem(item.id, 'quantity', Number(event.target.value))} />
                  {itemError?.quantity ? <span className="text-xs text-rose-500">{itemError.quantity}</span> : null}
                </label>
                <label className="text-sm text-[var(--text-muted)]">Price
                  <input type="number" step="0.01" className={fieldClass(Boolean(itemError?.price))} value={item.price} onChange={(event) => setItem(item.id, 'price', Number(event.target.value))} />
                  {itemError?.price ? <span className="text-xs text-rose-500">{itemError.price}</span> : null}
                </label>
                <div className="text-sm text-[var(--text-muted)]">Total
                  <p className="mt-3 text-base font-bold text-[var(--text-primary)]">{(item.quantity * item.price).toFixed(2)}</p>
                </div>
                <button type="button" onClick={() => removeItem(item.id)} className="self-end rounded-lg px-3 py-2 text-sm font-bold text-rose-600 transition hover:bg-rose-100/60">Remove</button>
              </div>
            )
          })}
        </div>

        <button type="button" onClick={addItem} className="mt-4 w-full rounded-full bg-[var(--surface)] px-4 py-3 text-sm font-bold text-[var(--text-secondary)] transition hover:bg-[var(--surface-hover)]">
          + Add New Item
        </button>
      </section>

      <footer className="flex flex-wrap items-center justify-end gap-2 border-t border-[var(--line)] pt-5">
        <button type="button" onClick={onCancel} className="rounded-full bg-[var(--surface)] px-4 py-2 text-sm font-bold text-[var(--text-secondary)] transition hover:bg-[var(--surface-hover)]">Discard</button>
        <button type="button" onClick={() => submit('draft')} className="rounded-full bg-slate-800 px-4 py-2 text-sm font-bold text-white transition hover:bg-slate-700">Save as Draft</button>
        <button
          type="button"
          onClick={() => submit(mode === 'edit' && values.status !== 'draft' ? values.status : 'pending')}
          className="rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-bold text-white transition hover:bg-[var(--accent-strong)]"
        >
          {mode === 'create' || values.status === 'draft' ? 'Save & Send' : 'Save Changes'}
        </button>
      </footer>
    </form>
  )
}
