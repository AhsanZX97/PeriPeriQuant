import type { ComponentProps } from 'react'
import { ExternalLinkButton } from '@/components/ui/link-button'
import { siteConfig } from '@/config/site'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'yellow' | 'outline' | 'ghost'
type Size = 'sm' | 'md' | 'lg' | 'xl'

type DiscordButtonProps = Omit<
  ComponentProps<typeof ExternalLinkButton>,
  'href' | 'variant' | 'size' | 'children'
> & {
  variant?: Variant
  size?: Size
  label?: string
  showIcon?: boolean
}

function DiscordIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn('h-5 w-5', className)}
      fill="currentColor"
    >
      <path d="M20.317 4.369A19.79 19.79 0 0 0 16.558 3a14.94 14.94 0 0 0-.66 1.342 18.27 18.27 0 0 0-5.797 0A12.78 12.78 0 0 0 9.443 3a19.79 19.79 0 0 0-3.76 1.369C2.39 9.073 1.516 13.65 1.954 18.166a19.93 19.93 0 0 0 5.993 2.99c.484-.66.913-1.362 1.281-2.099a12.84 12.84 0 0 1-2.018-.957c.169-.124.335-.254.495-.388a14.27 14.27 0 0 0 12.59 0c.16.134.326.264.495.388-.65.382-1.328.7-2.02.957.369.737.798 1.439 1.282 2.099a19.93 19.93 0 0 0 5.992-2.99c.51-5.252-.85-9.787-3.727-13.797ZM8.683 15.474c-1.187 0-2.157-1.087-2.157-2.42 0-1.334.95-2.42 2.157-2.42 1.207 0 2.176 1.086 2.157 2.42 0 1.333-.95 2.42-2.157 2.42Zm6.634 0c-1.187 0-2.157-1.087-2.157-2.42 0-1.334.95-2.42 2.157-2.42 1.207 0 2.176 1.086 2.157 2.42 0 1.333-.95 2.42-2.157 2.42Z" />
    </svg>
  )
}

export function DiscordButton({
  variant = 'primary',
  size = 'md',
  label = 'Join the Discord',
  showIcon = true,
  className,
  ...props
}: DiscordButtonProps) {
  return (
    <ExternalLinkButton
      href={siteConfig.discordUrl}
      variant={variant}
      size={size}
      className={className}
      {...props}
    >
      {showIcon && <DiscordIcon />}
      <span>{label}</span>
    </ExternalLinkButton>
  )
}
