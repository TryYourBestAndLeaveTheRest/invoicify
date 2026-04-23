import type { Invoice } from '../types/invoice'
import { calculateDueDate } from '../utils/format'

const today = new Date().toISOString().slice(0, 10)

export const initialInvoices: Invoice[] = [
  {
    id: 'RT3080',
    createdAt: today,
    paymentDue: calculateDueDate(today, 30),
    description: 'Brand identity refresh',
    paymentTerms: 30,
    clientName: 'Jensen Huang',
    clientEmail: 'jensen@nv-example.com',
    status: 'pending',
    senderAddress: {
      street: '19 Union Terrace',
      city: 'London',
      postCode: 'E1 3EZ',
      country: 'United Kingdom',
    },
    clientAddress: {
      street: '84 Church Way',
      city: 'Bradford',
      postCode: 'BD1 9PB',
      country: 'United Kingdom',
    },
    items: [
      { id: 'item-1', name: 'Logo exploration', quantity: 1, price: 1800, total: 1800 },
      { id: 'item-2', name: 'Design guidelines', quantity: 1, price: 1200, total: 1200 },
    ],
    total: 3000,
  },
  {
    id: 'XM9141',
    createdAt: today,
    paymentDue: calculateDueDate(today, 7),
    description: 'Mobile app redesign',
    paymentTerms: 7,
    clientName: 'Alex Morgan',
    clientEmail: 'alex@example.com',
    status: 'draft',
    senderAddress: {
      street: '19 Union Terrace',
      city: 'London',
      postCode: 'E1 3EZ',
      country: 'United Kingdom',
    },
    clientAddress: {
      street: '4 Green Avenue',
      city: 'Birmingham',
      postCode: 'B10 3XZ',
      country: 'United Kingdom',
    },
    items: [{ id: 'item-3', name: 'Wireframes', quantity: 4, price: 250, total: 1000 }],
    total: 1000,
  },
]
