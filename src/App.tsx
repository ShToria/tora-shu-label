import { useState } from 'react'
import { playFeed, playKey, playPrintKey, playWarning } from './lib/sound'
import { Header } from './components/Header'
import { PRODUCTS } from './data/products'
import { useRoute } from './hooks/useRoute'
import { HistoryPage } from './pages/HistoryPage'
import { PrinterPage } from './pages/PrinterPage'
import { StackPage } from './pages/StackPage'
import { WorkflowPage } from './pages/WorkflowPage'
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
    playKey(!modes[key])
    setModes((m) => ({ ...m, [key]: !m[key] }))
  }

  const print = () => {
    setWarningOpen(false)
    playFeed()
    setJob({
      id: Date.now(),
      products: modes.auto ? PRODUCTS : [PRODUCTS[0]],
      modes: { ...modes },
    })
  }

  // Если включено не всё — сначала предупреждение, печать только по подтверждению
  const requestPrint = () => {
    playPrintKey()
    if (missing.length > 0) {
      setWarningOpen(true)
      playWarning()
    } else print()
  }

  const printAnyway = () => {
    playKey()
    print()
  }

  const goBack = () => {
    playKey(false)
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
            onPrintAnyway={printAnyway}
            onGoBack={goBack}
          />
        )}
        {route === 'history' && <HistoryPage />}
        {route === 'workflow' && <WorkflowPage />}
        {route === 'stack' && <StackPage />}
      </main>

      <footer className="footer">
        © 2026 Viktoria Shu ·{' '}
        <a href="https://github.com/ShToria/tora-shu-label" target="_blank" rel="noreferrer">
          GitHub ShToria
        </a>
      </footer>
    </div>
  )
}

export default App
