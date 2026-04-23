import type { InvoiceFormErrors, InvoiceFormValues } from '../types/invoice'

const isPositiveNumber = (value: number): boolean => Number.isFinite(value) && value > 0
const isRequired = (value: string): boolean => value.trim().length > 0

const isValidEmail = (email: string): boolean => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}

export const validateInvoiceForm = (values: InvoiceFormValues): InvoiceFormErrors => {
  const errors: InvoiceFormErrors = { itemErrors: {} }

  if (!isRequired(values.clientName)) {
    errors.clientName = 'Client name is required.'
  }

  if (!isValidEmail(values.clientEmail)) {
    errors.clientEmail = 'Please enter a valid email address.'
  }

  if (!isRequired(values.description)) {
    errors.description = 'Project description is required.'
  }

  if (!isRequired(values.createdAt)) {
    errors.createdAt = 'Issue date is required.'
  }

  if (!isPositiveNumber(values.paymentTerms)) {
    errors.paymentTerms = 'Payment terms must be a positive number.'
  }

  const sender = values.senderAddress
  if (![sender.street, sender.city, sender.postCode, sender.country].every(isRequired)) {
    errors.senderAddress = 'All sender address fields are required.'
  }

  const client = values.clientAddress
  if (![client.street, client.city, client.postCode, client.country].every(isRequired)) {
    errors.clientAddress = 'All client address fields are required.'
  }

  if (values.items.length === 0) {
    errors.items = 'At least one invoice item is required.'
  }

  values.items.forEach((item) => {
    const itemError: { name?: string; quantity?: string; price?: string } = {}

    if (!isRequired(item.name)) {
      itemError.name = 'Required'
    }

    if (!isPositiveNumber(item.quantity)) {
      itemError.quantity = 'Must be > 0'
    }

    if (!isPositiveNumber(item.price)) {
      itemError.price = 'Must be > 0'
    }

    if (Object.keys(itemError).length > 0) {
      errors.itemErrors![item.id] = itemError
    }
  })

  if (errors.itemErrors && Object.keys(errors.itemErrors).length === 0) {
    delete errors.itemErrors
  }

  return errors
}

export const hasFormErrors = (errors: InvoiceFormErrors): boolean => {
  const { itemErrors, ...rest } = errors
  const hasMainErrors = Object.values(rest).some(Boolean)
  const hasItemErrors = itemErrors ? Object.keys(itemErrors).length > 0 : false

  return hasMainErrors || hasItemErrors
}
