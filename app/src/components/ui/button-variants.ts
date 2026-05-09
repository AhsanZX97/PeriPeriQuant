import { cva } from 'class-variance-authority'

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border-2 border-brand-ink font-bold uppercase tracking-wide transition-[transform,box-shadow,background-color] active:translate-x-[2px] active:translate-y-[2px] active:shadow-chunky-sm focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-yellow/60 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-brand-red text-white shadow-chunky hover:bg-brand-red-dark',
        yellow: 'bg-brand-yellow text-brand-ink shadow-chunky hover:bg-brand-yellow-dark',
        outline:
          'bg-white text-brand-ink shadow-chunky-sm hover:bg-brand-cream',
        ghost:
          'border-transparent shadow-none text-brand-ink hover:bg-brand-yellow/30 hover:border-brand-ink',
      },
      size: {
        sm: 'h-9 px-3 text-sm',
        md: 'h-11 px-5 text-sm',
        lg: 'h-14 px-7 text-base',
        xl: 'h-16 px-9 text-lg',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
)
