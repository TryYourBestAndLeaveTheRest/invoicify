import { createContext, useContext, useMemo, useReducer, type PropsWithChildren } from 'react'
import { initialInvoices } from '../data/mockInvoices'
import type { Invoice, InvoiceStatus } from '../types/invoice'
import { getFromStorage, saveToStorage, STORAGE_KEYS } from '../utils/storage'

type InvoiceAction =
  | { type: 'create'; payload: Invoice }
  | { type: 'update'; payload: Invoice }
  | { type: 'delete'; payload: { id: string } }
  | { type: 'markPaid'; payload: { id: string } }

const invoiceReducer = (state: Invoice[], action: InvoiceAction): Invoice[] => {
  switch (action.type) {
    case 'create':
      return [action.payload, ...state]
    case 'update':
      return state.map((invoice) => (invoice.id === action.payload.id ? action.payload : invoice))
    case 'delete':
      return state.filter((invoice) => invoice.id !== action.payload.id)
    case 'markPaid':
      return state.map((invoice) => {
        if (invoice.id !== action.payload.id) {
          return invoice
        }

        return invoice.status === 'pending' ? { ...invoice, status: 'paid' } : invoice
      })
    default:
      return state
  }
}

export type InvoiceFilter = {
  draft: boolean
  pending: boolean
  paid: boolean
}

type InvoiceContextValue = {
  invoices: Invoice[]
  filteredInvoices: Invoice[]
  filter: InvoiceFilter
  setFilter: (filter: InvoiceFilter) => void
  createInvoice: (invoice: Invoice) => void
  updateInvoice: (invoice: Invoice) => void
  deleteInvoice: (id: string) => void
  markInvoiceAsPaid: (id: string) => void
  getInvoiceById: (id: string) => Invoice | undefined
}

const DEFAULT_FILTER: InvoiceFilter = {
  draft: true,
  pending: true,
  paid: true,
}

const InvoiceContext = createContext<InvoiceContextValue | undefined>(undefined)

const shouldIncludeStatus = (status: InvoiceStatus, filter: InvoiceFilter): boolean => {
  if (status === 'draft') return filter.draft
  if (status === 'pending') return filter.pending
  return filter.paid
}

const getInitialInvoices = (): Invoice[] => {
  if (typeof window === 'undefined') {
    return initialInvoices
  }

  return getFromStorage<Invoice[]>(STORAGE_KEYS.invoices, initialInvoices)
}

export const InvoiceProvider = ({ children }: PropsWithChildren) => {
  const [invoices, dispatch] = useReducer(invoiceReducer, undefined, getInitialInvoices)
  const [filter, setFilter] = useReducer((_prev: InvoiceFilter, next: InvoiceFilter) => next, DEFAULT_FILTER)

  const filteredInvoices = useMemo(
    () => invoices.filter((invoice) => shouldIncludeStatus(invoice.status, filter)),
    [filter, invoices],
  )

  const createInvoice = (invoice: Invoice) => {
    const next = [invoice, ...invoices]
    saveToStorage(STORAGE_KEYS.invoices, next)
    dispatch({ type: 'create', payload: invoice })
  }

  const updateInvoice = (invoice: Invoice) => {
    const next = invoices.map((current) => (current.id === invoice.id ? invoice : current))
    saveToStorage(STORAGE_KEYS.invoices, next)
    dispatch({ type: 'update', payload: invoice })
  }

  const deleteInvoice = (id: string) => {
    const next = invoices.filter((invoice) => invoice.id !== id)
    saveToStorage(STORAGE_KEYS.invoices, next)
    dispatch({ type: 'delete', payload: { id } })
  }

  const markInvoiceAsPaid = (id: string) => {
    const next = invoices.map((invoice) => {
      if (invoice.id !== id) return invoice
      return invoice.status === 'pending' ? { ...invoice, status: 'paid' } : invoice
    })

    saveToStorage(STORAGE_KEYS.invoices, next)
    dispatch({ type: 'markPaid', payload: { id } })
  }

  const getInvoiceById = (id: string) => invoices.find((invoice) => invoice.id === id)

  const value = useMemo<InvoiceContextValue>(
    () => ({
      invoices,
      filteredInvoices,
      filter,
      setFilter,
      createInvoice,
      updateInvoice,
      deleteInvoice,
      markInvoiceAsPaid,
      getInvoiceById,
    }),
    [filter, filteredInvoices, invoices],
  )

  return <InvoiceContext.Provider value={value}>{children}</InvoiceContext.Provider>
}

export const useInvoices = (): InvoiceContextValue => {
  const context = useContext(InvoiceContext)
  if (!context) {
    throw new Error('useInvoices must be used within InvoiceProvider')
  }

  return context
}
