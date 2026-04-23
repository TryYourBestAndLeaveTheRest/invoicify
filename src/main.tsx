import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { InvoiceProvider } from './context/InvoiceContext.tsx'
import { ThemeProvider } from './context/ThemeContext.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <InvoiceProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </InvoiceProvider>
    </ThemeProvider>
  </StrictMode>,
)
