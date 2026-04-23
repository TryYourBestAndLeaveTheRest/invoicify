
import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { InvoiceDetailPage } from './pages/InvoiceDetailPage'
import { InvoiceFormPage } from './pages/InvoiceFormPage'
import { InvoicesPage } from './pages/InvoicesPage'

function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<InvoicesPage />} />
        <Route path="invoice/new" element={<InvoiceFormPage />} />
        <Route path="invoice/:id" element={<InvoiceDetailPage />} />
        <Route path="invoice/:id/edit" element={<InvoiceFormPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
