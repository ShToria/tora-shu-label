export type Category = 'green' | 'oolong' | 'red' | 'coffee'

export interface Product {
  id: string
  /** Как товар записан «до порядка»: дубли, капс, пропуски */
  messy: { name: string; specs: string; sku: string }
  /** Как товар выглядит после наведения порядка в данных */
  clean: {
    name: string
    category: Category
    weight: string
    temp: string
    time: string
    sku: string
  }
  /** Тираж этикеток, посчитанный «по продажам» (демо-данные) */
  printRun: number
}

export type ModeKey = 'data' | 'auto' | 'design'
export type Modes = Record<ModeKey, boolean>

/** Порядок как в реальной работе: данные → дизайн → автоматизация */
export const MODE_ORDER: ModeKey[] = ['data', 'design', 'auto']

export interface PrintJob {
  id: number
  products: Product[]
  modes: Modes
}
