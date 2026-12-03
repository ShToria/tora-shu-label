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
  return (
    <section className="page-printer" aria-labelledby="printer-title">
      <div className="page-printer__head">
        <h1 className="page-title" id="printer-title">Всё началось с&nbsp;этикеток</h1>
        <p className="page-printer__hint">Включай кнопки в любом порядке и жми печать.</p>
      </div>
      <Printer products={PRODUCTS} {...props} />
    </section>
  )
}
