import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

type SectionProps = HTMLAttributes<HTMLElement> & {
  bleed?: boolean
}

export function Section({ className, bleed = false, ...props }: SectionProps) {
  return (
    <section
      className={cn(
        bleed ? 'py-16 md:py-24' : 'py-12 md:py-20',
        className,
      )}
      {...props}
    />
  )
}

export function Container({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('container', className)} {...props} />
}
