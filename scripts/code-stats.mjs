// Считает, из чего состоит код приложения: непустые строки в src по категориям.
// Результат — src/data/codeStats.json, его показывает граф на странице «Стек».
// Запускается сам перед каждой сборкой (npm run build → prebuild), так что доли всегда актуальные.
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { join, basename, dirname } from 'node:path'

const SRC = 'src'
const OUT = join(SRC, 'data', 'codeStats.json')

/** Категория файла — по тому, что в нём лежит */
function category(path) {
  const name = basename(path)
  // Считаем только код: картинки (этикетки SVG) и сгенерированный JSON — не код
  if (!/\.(css|tsx?)$/.test(name)) return null
  if (name === 'Logo.tsx') return 'logic' // вектор логотипа: одна строка, считаем вместе с логикой
  if (name.endsWith('.css')) return 'styles'
  if (basename(dirname(path)) === 'data') return 'content'
  if (name.endsWith('.tsx')) return 'components'
  return 'logic'
}

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    return statSync(path).isDirectory() ? walk(path) : [path]
  })
}

const lines = { styles: 0, components: 0, content: 0, logic: 0 }
for (const file of walk(SRC)) {
  const cat = category(file)
  if (!cat) continue
  lines[cat] += readFileSync(file, 'utf8').split('\n').filter((l) => l.trim()).length
}

const total = Object.values(lines).reduce((a, b) => a + b, 0)
writeFileSync(OUT, JSON.stringify({ total, lines }, null, 2) + '\n')
console.log(`code-stats: ${total} строк`, lines)
