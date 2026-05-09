import { useState } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { SendCv } from './send-cv'

type SendCvDialogProps = {
  className?: string
  buttonLabel?: string
  endpoint?: string
}

export function SendCvDialog({
  className,
  buttonLabel = 'Send CV',
  endpoint = '/api/cv',
}: SendCvDialogProps) {
  const [open, setOpen] = useState(false)
  const [formStartedAt, setFormStartedAt] = useState<number | null>(null)

  function closeDialog() {
    setOpen(false)
    setFormStartedAt(null)
  }

  return (
    <>
      <Button
        className={className}
        size="lg"
        onClick={() => {
          setFormStartedAt(Date.now())
          setOpen(true)
        }}
        type="button"
      >
        {buttonLabel}
      </Button>

      {open && formStartedAt != null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] grid place-items-center bg-black/60 p-4"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeDialog()
          }}
        >
          <div
            className={cn(
              'w-full max-w-xl rounded-2xl border-2 border-brand-ink bg-white shadow-chunky',
            )}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b-2 border-brand-ink p-5">
              <div>
                <p className="font-display text-xl uppercase tracking-tight">
                  Send your CV
                </p>
                <p className="mt-1 text-sm text-brand-ink/70">
                  PDF only. We forward it to Discord via webhook.
                </p>
              </div>
              <button
                type="button"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border-2 border-brand-ink bg-white shadow-chunky-sm hover:bg-brand-cream"
                onClick={closeDialog}
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-5">
              <SendCv
                endpoint={endpoint}
                formStartedAt={formStartedAt}
              />
              <p className="mt-4 text-xs text-brand-ink/60">
                By sending a CV you consent to us receiving it in our Discord
                channel. Don’t include secrets you don’t want forwarded.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
