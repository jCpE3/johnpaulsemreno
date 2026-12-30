// Shared looks, so every button and card reacts the same way: a small colour shift,
// a soft glow, a 1px lift on hover, and a light press when clicked.
const feel = 'cursor-pointer transition duration-200 ease-out hover:-translate-y-px active:translate-y-0 active:scale-[0.98]'

export const solid = `${feel} bg-accent text-white shadow-sm shadow-accent/25 hover:bg-blue-700 hover:shadow-md hover:shadow-accent/40 dark:hover:bg-blue-500`

export const outline = `${feel} border border-edge bg-card backdrop-blur-sm hover:border-accent/60 hover:bg-accent/10 hover:text-accent-ink hover:shadow-md hover:shadow-accent/20`

// Round icon button (theme toggle, menu)
export const iconButton = `${outline} grid size-10 shrink-0 place-items-center rounded-full sm:size-9`

// Glass panel
export const panel = 'border border-line bg-card backdrop-blur-md'

// Panel that reacts when hovered
export const lift =
  'transition duration-200 ease-out hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-lg hover:shadow-accent/20'

// Small label chips
export const chip = 'transition duration-200 hover:border-accent/60 hover:bg-accent/15 hover:text-accent-ink'
