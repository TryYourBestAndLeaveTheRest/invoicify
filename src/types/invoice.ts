export type InvoiceStatus = 'draft' | 'pending' | 'paid'

export type Address = {
  street: string
  city: string
  postCode: string
  country: string
}

export type InvoiceItem = {
  id: string
  name: string
  quantity: number
  price: number
  total: number
}

export type Invoice = {
  id: string
  createdAt: string
  paymentDue: string
  description: string
  paymentTerms: number
  clientName: string
  clientEmail: string
  status: InvoiceStatus
  senderAddress: Address
  clientAddress: Address
  items: InvoiceItem[]
  total: number
}

export type InvoiceFormValues = Omit<Invoice, 'id' | 'createdAt' | 'paymentDue' | 'total' | 'status'> & {
  createdAt: string
  status: InvoiceStatus
}

export type InvoiceFormErrors = {
  clientName?: string
  clientEmail?: string
  description?: string
  createdAt?: string
  paymentTerms?: string
  senderAddress?: string
  clientAddress?: string
  items?: string
  itemErrors?: Record<string, { name?: string; quantity?: string; price?: string }>
}
