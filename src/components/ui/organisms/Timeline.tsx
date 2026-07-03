import { cn } from '@/lib/utils'

export interface TimelineEvent {
  id: string
  action: string
  actor: string
  payload?: Record<string, unknown>
  created_at: string
}

export function Timeline({ events, className }: { events: TimelineEvent[]; className?: string }) {
  return (
    <ol className={cn('relative border-l border-border ml-3', className)}>
      {events.map((ev, i) => (
        <li key={ev.id} className={cn('ml-6', i < events.length - 1 && 'pb-6')}>
          <span className="absolute -left-1.5 flex h-3 w-3 items-center justify-center rounded-full bg-primary ring-2 ring-surface" />
          <div className="flex flex-col gap-0.5">
            <p className="text-sm font-medium text-foreground">{ev.action.replace(/\./g, ' › ')}</p>
            <p className="text-xs text-muted-fg">
              {ev.actor} · {new Date(ev.created_at).toLocaleString('en-IN')}
            </p>
            {ev.payload && Object.keys(ev.payload).length > 0 && (
              <pre className="mt-1 rounded bg-surface-raised px-2 py-1 text-xs text-foreground-subtle overflow-x-auto">
                {JSON.stringify(ev.payload, null, 2)}
              </pre>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}
