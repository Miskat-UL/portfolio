import { content } from '../../data/content'
import { useClock } from '../../hooks/useClock'

const timeFormat = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
})

/** Dark bar fixed to the bottom of the screen: green dot, "online", live clock. */
export function StatusBar() {
  const now = useClock()

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex h-12 items-center gap-6 bg-ink px-6 font-mono text-sm text-white/85">
      <span className="flex items-center gap-2.5">
        <span aria-hidden className="size-2 rounded-full bg-online" />
        {content.statusBar.label}
      </span>
      <time dateTime={now.toISOString()} className="tabular-nums">
        {timeFormat.format(now)}
      </time>
    </div>
  )
}
