import { useSyncExternalStore } from 'react'
import { isMuted, setMuted, subscribe } from '../lib/sound'

/** Включён ли звук — общий для кнопки в шапке и звуков принтера */
export function useSound() {
  const muted = useSyncExternalStore(subscribe, isMuted)
  return { muted, toggle: () => setMuted(!muted) }
}
