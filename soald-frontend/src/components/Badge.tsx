
type BadgeProps = {
  label: string;
  color?: 'success' | 'warning' | 'error' | 'default';
};

const badgeColors: Record<NonNullable<BadgeProps['color']>, string> = {
  success: 'bg-success/15 text-success ring-success/35',
  warning: 'bg-highlight/15 text-highlight ring-highlight/35',
  error: 'bg-[#ff6b6b]/15 text-[#ff8a8a] ring-[#ff6b6b]/35',
  default: 'bg-white/10 text-white/70 ring-white/15',
};

export function Badge({ label, color = 'default' }: BadgeProps) {
  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ${badgeColors[color]}`}>
        {label}
    </span>
  );
}
