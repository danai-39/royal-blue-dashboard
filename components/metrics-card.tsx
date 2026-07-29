interface MetricsCardProps {
  label: string
  value: string | number
  subtext?: string
  icon?: React.ReactNode
}

export function MetricsCard({ label, value, subtext, icon }: MetricsCardProps) {
  return (
    <div className="shop-panel rounded-lg p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            {label}
          </p>
          <p className="font-display text-2xl sm:text-3xl font-semibold text-ink mt-2 tabular-nums tracking-tight">
            {value}
          </p>
          {subtext && (
            <p className="text-xs text-muted-foreground mt-1.5 leading-snug">{subtext}</p>
          )}
        </div>
        {icon && (
          <div className="shrink-0 text-brand/40 mt-0.5">{icon}</div>
        )}
      </div>
    </div>
  )
}
