/*
  Звуки принтера. Файлов нет: каждый звук собирается в браузере через Web Audio API
  из простых волн и шума, поэтому ничего не весит и не требует лицензий.
  Звук включён по умолчанию, выбор хранится в localStorage.
  Браузер разрешает звук только после действия пользователя — у нас все звуки и так идут от кликов.
*/

const KEY = 'label-app:sound'

let muted = readMuted()
const listeners = new Set<() => void>()
let ctx: AudioContext | null = null
let noise: AudioBuffer | null = null

function readMuted() {
  try {
    return localStorage.getItem(KEY) === 'off'
  } catch {
    return false
  }
}

export function isMuted() {
  return muted
}

export function setMuted(value: boolean) {
  muted = value
  try {
    localStorage.setItem(KEY, value ? 'off' : 'on')
  } catch {
    // хранилище недоступно — выбор просто не запомнится
  }
  listeners.forEach((l) => l())
}

export function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

/** Аудио создаётся при первом звуке: до клика браузер его всё равно не запустит */
function audio(): AudioContext | null {
  if (muted || typeof window === 'undefined' || !('AudioContext' in window)) return null
  if (!ctx) {
    ctx = new AudioContext()
    // Секунда белого шума — из неё режутся щелчки и шорох бумаги
    noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
    const data = noise.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  }
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Короткий тон с быстрой атакой и затуханием */
function tone(a: AudioContext, opts: { freq: number; to?: number; type?: OscillatorType; at?: number; dur: number; vol: number }) {
  const t = a.currentTime + (opts.at ?? 0)
  const osc = a.createOscillator()
  const gain = a.createGain()
  osc.type = opts.type ?? 'sine'
  osc.frequency.setValueAtTime(opts.freq, t)
  if (opts.to) osc.frequency.exponentialRampToValueAtTime(opts.to, t + opts.dur)
  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.exponentialRampToValueAtTime(opts.vol, t + 0.004)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + opts.dur)
  osc.connect(gain).connect(a.destination)
  osc.start(t)
  osc.stop(t + opts.dur + 0.02)
}

/** Кусок шума через фильтр: щелчок, шорох */
function hiss(a: AudioContext, opts: { at?: number; dur: number; vol: number; freq: number; q?: number; type?: BiquadFilterType }) {
  if (!noise) return
  const t = a.currentTime + (opts.at ?? 0)
  const src = a.createBufferSource()
  const filter = a.createBiquadFilter()
  const gain = a.createGain()
  src.buffer = noise
  filter.type = opts.type ?? 'bandpass'
  filter.frequency.value = opts.freq
  filter.Q.value = opts.q ?? 1
  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.exponentialRampToValueAtTime(opts.vol, t + 0.003)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + opts.dur)
  src.connect(filter).connect(gain).connect(a.destination)
  src.start(t, Math.random() * 0.5)
  src.stop(t + opts.dur + 0.02)
}

/** Кнопка опции: включение звучит чуть выше, выключение — ниже */
export function playKey(on = true) {
  const a = audio()
  if (!a) return
  hiss(a, { dur: 0.03, vol: 0.18, freq: on ? 3200 : 2400, q: 2 })
  tone(a, { freq: on ? 190 : 140, to: on ? 120 : 90, dur: 0.06, vol: 0.12 })
}

/** Большая кнопка «Печать»: глуше и тяжелее */
export function playPrintKey() {
  const a = audio()
  if (!a) return
  hiss(a, { dur: 0.05, vol: 0.2, freq: 1800, q: 1.5 })
  tone(a, { freq: 120, to: 70, dur: 0.12, vol: 0.2 })
}

/** Предупреждение: два коротких сигнала вниз */
export function playWarning() {
  const a = audio()
  if (!a) return
  tone(a, { freq: 880, type: 'triangle', at: 0.06, dur: 0.12, vol: 0.09 })
  tone(a, { freq: 660, type: 'triangle', at: 0.22, dur: 0.16, vol: 0.09 })
}

/** Выезд ленты: мотор и шорох бумаги тремя рывками, в такт анимации tape-feed (1,9 с) */
export function playFeed() {
  const a = audio()
  if (!a) return
  const bursts = reduceMotion() ? [[0.05, 0.25]] : [[0.05, 0.53], [0.68, 1.22], [1.37, 1.9]]
  for (const [start, end] of bursts) {
    const dur = end - start
    // Мотор: низкое жужжание с «шагами» шагового двигателя
    const t = a.currentTime + start
    const motor = a.createOscillator()
    const lp = a.createBiquadFilter()
    const gain = a.createGain()
    const step = a.createOscillator()
    const stepGain = a.createGain()
    motor.type = 'sawtooth'
    motor.frequency.value = 110
    lp.type = 'lowpass'
    lp.frequency.value = 600
    step.frequency.value = 38
    stepGain.gain.value = 0.03
    gain.gain.setValueAtTime(0.0001, t)
    gain.gain.exponentialRampToValueAtTime(0.06, t + 0.03)
    gain.gain.setValueAtTime(0.06, t + dur - 0.05)
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    step.connect(stepGain).connect(gain.gain)
    motor.connect(lp).connect(gain).connect(a.destination)
    motor.start(t)
    step.start(t)
    motor.stop(t + dur + 0.02)
    step.stop(t + dur + 0.02)
    // Шорох бумаги
    hiss(a, { at: start, dur, vol: 0.05, freq: 4200, q: 0.7 })
  }
  // Короткий щелчок, когда лента остановилась
  const last = bursts[bursts.length - 1][1]
  hiss(a, { at: last, dur: 0.025, vol: 0.14, freq: 2600, q: 3 })
}
