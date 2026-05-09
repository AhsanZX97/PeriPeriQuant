import { forwardRef } from 'react'
import type { AnchorHTMLAttributes } from 'react'
import { Link } from 'react-router-dom'
import type { LinkProps } from 'react-router-dom'
import { type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { buttonVariants } from './button-variants'

type CommonProps = VariantProps<typeof buttonVariants> & {
  className?: string
  children?: React.ReactNode
}

type ExternalProps = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { to?: never }

type InternalProps = CommonProps & Omit<LinkProps, 'className'>

export const ExternalLinkButton = forwardRef<HTMLAnchorElement, ExternalProps>(
  ({ className, variant, size, ...props }, ref) => (
    <a
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      target="_blank"
      rel="noreferrer"
      {...props}
    />
  ),
)
ExternalLinkButton.displayName = 'ExternalLinkButton'

export const InternalLinkButton = forwardRef<HTMLAnchorElement, InternalProps>(
  ({ className, variant, size, ...props }, ref) => (
    <Link
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  ),
)
InternalLinkButton.displayName = 'InternalLinkButton'
