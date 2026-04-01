import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import AppLayout from './components/layout/AppLayout'
import HomePage from './pages/HomePage'

// Placeholder pages for future pages
function ComingSoon({ title }) {
  return (
    <main
      className="flex-1 flex flex-col items-center justify-center p-8"
      style={{ minHeight: '100dvh', color: 'var(--text-secondary)' }}
    >
      <h1 className="text-3xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
        {title}
      </h1>
      <p style={{ color: 'var(--text-muted)' }}>Coming soon…</p>
    </main>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<HomePage />} />
            <Route path="/portfolio"         element={<ComingSoon title="Portfolio" />} />
            <Route path="/creative-partners" element={<ComingSoon title="Creative Partners" />} />
            <Route path="/contact"           element={<ComingSoon title="Contact" />} />
            <Route path="*"                  element={<ComingSoon title="404 — Not Found" />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}
