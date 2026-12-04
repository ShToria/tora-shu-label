import { useSound } from '../hooks/useSound'

export function SoundToggle() {
  const { muted, toggle } = useSound()
  const label = muted ? 'Включить звук принтера' : 'Выключить звук принтера'

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={label}
      aria-pressed={!muted}
      title={label}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
        {muted ? (
          <path d="M16 9.5l5 5M21 9.5l-5 5" />
        ) : (
          <path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.3 6.5a8 8 0 0 1 0 11" />
        )}
      </svg>
    </button>
  )
}
