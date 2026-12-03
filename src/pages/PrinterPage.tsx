import { useState } from 'react'
import { AboutDialog } from '../components/AboutDialog'
import { Printer } from '../components/Printer'
import { PRODUCTS } from '../data/products'
import type { ModeKey, Modes, PrintJob } from '../types'

interface Props {
  modes: Modes
  job: PrintJob | null
  warning: ModeKey[] | null
  onToggle: (key: ModeKey) => void
  onPrint: () => void
  onPrintAnyway: () => void
  onGoBack: () => void
}

export function PrinterPage(props: Props) {
  const [aboutOpen, setAboutOpen] = useState(false)

  return (
    <section className="page-printer" aria-labelledby="printer-title">
      <div className="page-printer__head">
        <h1 className="page-title" id="printer-title">Всё началось с&nbsp;этикеток</h1>
        <div className="page-printer__hint-row">
          <p className="page-printer__hint">Выбери опции и запускай печать</p>
          <button
            type="button"
            className="page-printer__why"
            onClick={() => setAboutOpen(true)}
            aria-label="Почему так?"
            title="Почему так?"
          >
            ?
          </button>
        </div>
      </div>
      <Printer products={PRODUCTS} {...props} />
      <AboutDialog open={aboutOpen} onClose={() => setAboutOpen(false)} />
    </section>
  )
}
