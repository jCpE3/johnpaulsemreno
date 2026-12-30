import { outline } from '../ui.js'

// icon={false} hides the arrow, for buttons that open a popup instead of expanding a list
export default function ViewMore({ open, onToggle, icon = true }) {
  return (
    <button
      type="button"
      aria-expanded={open}
      onClick={onToggle}
      className={`group mt-6 inline-flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold ${outline}`}
    >
      {open ? 'View less' : 'View more'}
      {icon && (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`size-4 motion-safe:transition-transform motion-safe:duration-300 ${open ? 'rotate-180' : 'group-hover:translate-y-0.5'}`}>
          <path d="M6 9l6 6 6-6" />
        </svg>
      )}
    </button>
  )
}
