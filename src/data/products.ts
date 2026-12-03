import type { Category, Product } from '../types'

/** Выдуманная чайно-кофейная лавка «Лист». Все данные демонстрационные. */
export const PRODUCTS: Product[] = [
  {
    id: 'tgy',
    messy: { name: 'улун те гуань инь НОВЫЙ!! tie guan yin (2)', specs: '75гр / 90С? / 3-5мин', sku: 'арт: ???' },
    clean: { name: 'Те Гуань Инь', category: 'oolong', weight: '75 г', temp: '90 °C', time: '3 мин', sku: '104-233' },
    printRun: 48,
  },
  {
    id: 'sencha',
    messy: { name: 'Сенча япония зел. ЧАЙ sencha!!', specs: '100 гр / 80 / ?', sku: 'арт: 0' },
    clean: { name: 'Сенча', category: 'green', weight: '100 г', temp: '80 °C', time: '2 мин', sku: '104-118' },
    printRun: 36,
  },
  {
    id: 'dianhong',
    messy: { name: 'красный чай ДЯНЬ ХУН (дяньхун)', specs: '50г / кипяток? / ?', sku: 'арт: —' },
    clean: { name: 'Дяньхун', category: 'red', weight: '50 г', temp: '95 °C', time: '4 мин', sku: '104-240' },
    printRun: 22,
  },
  {
    id: 'yirga',
    messy: { name: 'кофе эфиопия иргачефе ИРГАЧЕФФЕ 250', specs: '250 / 92 / 4мин', sku: 'арт: 2025?' },
    clean: { name: 'Иргачеффе', category: 'coffee', weight: '250 г', temp: '92 °C', time: '4 мин', sku: '201-015' },
    printRun: 42,
  },
]

export const CATEGORY_LABEL: Record<Category, string> = {
  green: 'Зелёный',
  oolong: 'Улун',
  red: 'Красный',
  coffee: 'Кофе',
}
