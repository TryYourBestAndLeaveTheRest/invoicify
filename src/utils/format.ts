export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    minimumFractionDigits: 2,
  }).format(amount)
}
 
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString)

  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date)
}

export const calculateDueDate = (createdAt: string, paymentTerms: number): string => {
  const base = new Date(createdAt)
  base.setDate(base.getDate() + paymentTerms)

  return base.toISOString().slice(0, 10)
}
