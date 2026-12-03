import { Printer } from '../components/Printer'
import { PRODUCTS } from '../data/products'
import { routeHref } from '../hooks/useRoute'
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
        <div className="page-printer__hint-row">
          <p className="page-printer__hint">Выбери опции и запускай печать</p>
          <a className="page-printer__why" href={routeHref('history')} aria-label="Почему так? История" title="Почему так?">
            ?
          </a>
        </div>
      </div>
      <Printer products={PRODUCTS} {...props} />
    </section>
  )
}
