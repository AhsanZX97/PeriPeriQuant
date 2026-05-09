import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: 'red' | 'yellow' | 'outline'
}

export function Badge({
  className,
  variant = 'red',
  ...props
}: BadgeProps) {
  const styles = {
    red: 'bg-brand-red text-white',
    yellow: 'bg-brand-yellow text-brand-ink',
    outline: 'bg-white text-brand-ink',
  }[variant]

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border-2 border-brand-ink px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider shadow-chunky-sm',
        styles,
        className,
      )}
      {...props}
    />
  )
}
