import { useState } from 'react'
import { Header } from './components/Header'
import { PRODUCTS } from './data/products'
import { useRoute } from './hooks/useRoute'
import { AboutPage } from './pages/AboutPage'
import { PrinterPage } from './pages/PrinterPage'
import { StubPage } from './pages/StubPage'
import { MODE_ORDER } from './types'
import type { ModeKey, Modes, PrintJob } from './types'
import './App.css'

function App() {
  const route = useRoute()

  // Состояние принтера живёт здесь, чтобы не сбрасываться при переходе между страницами
  const [modes, setModes] = useState<Modes>({ data: false, design: false, auto: false })
  const [job, setJob] = useState<PrintJob | null>(null)
  const [warningOpen, setWarningOpen] = useState(false)

  const missing = MODE_ORDER.filter((key) => !modes[key])

  const toggle = (key: ModeKey) => {
    setWarningOpen(false) // любое переключение закрывает предупреждение
    setModes((m) => ({ ...m, [key]: !m[key] }))
  }

  const print = () => {
    setWarningOpen(false)
    setJob({
      id: Date.now(),
      products: modes.auto ? PRODUCTS : [PRODUCTS[0]],
      modes: { ...modes },
    })
  }

  // Если включено не всё — сначала предупреждение, печать только по подтверждению
  const requestPrint = () => (missing.length > 0 ? setWarningOpen(true) : print())

  const goBack = () => {
    setWarningOpen(false)
    document.getElementById(`btn-${missing[0]}`)?.focus()
  }

  return (
    <div className="page">
      <Header route={route} />

      <main className="main">
        {route === 'printer' && (
          <PrinterPage
            modes={modes}
            job={job}
            warning={warningOpen ? missing : null}
            onToggle={toggle}
            onPrint={requestPrint}
            onPrintAnyway={print}
            onGoBack={goBack}
          />
        )}
        {route === 'about' && <AboutPage />}
        {route === 'workflow' && <StubPage title="AI Workflow" />}
        {route === 'stack' && <StubPage title="Стек" />}
      </main>

      <footer className="footer">© 2026 Viktoria Shu · GitHub ShToria</footer>
    </div>
  )
}

export default App
