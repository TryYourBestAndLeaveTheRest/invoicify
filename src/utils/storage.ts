export const STORAGE_KEYS = {
  invoices: 'invoicify.invoices.v1',
  theme: 'invoicify.theme.v1',
} as const

export const getFromStorage = <T>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) {
      return fallback
    }

    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export const saveToStorage = <T>(key: string, value: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // No-op if storage is unavailable.
  }
}
