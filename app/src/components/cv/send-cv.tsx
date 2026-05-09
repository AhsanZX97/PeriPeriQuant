import { useId, useMemo, useState } from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

type SendCvProps = {
  endpoint: string
  className?: string
  maxSizeBytes?: number
}

function isPdfFile(file: File) {
  const byType = file.type === 'application/pdf'
  const byName = file.name.toLowerCase().endsWith('.pdf')
  return byType || byName
}

export function SendCv({
  endpoint,
  className,
  maxSizeBytes = 5 * 1024 * 1024,
}: SendCvProps) {
  const id = useId()
  const [file, setFile] = useState<File | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [status, setStatus] = useState<'idle' | 'uploading' | 'done'>('idle')

  const helper = useMemo(() => {
    const mb = Math.round((maxSizeBytes / (1024 * 1024)) * 10) / 10
    return `PDF only. Up to ${mb}MB.`
  }, [maxSizeBytes])

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    if (!file) {
      setError('Please upload a PDF.')
      return
    }
    if (!isPdfFile(file)) {
      setError('PDF only. Please upload a PDF.')
      return
    }
    if (file.size > maxSizeBytes) {
      setError('That PDF is too large.')
      return
    }

    setStatus('uploading')
    try {
      const form = new FormData()
      form.append('cv', file)

      const res = await fetch(endpoint, { method: 'POST', body: form })
      if (!res.ok) {
        const msg = await res.text().catch(() => '')
        throw new Error(msg || 'Upload failed')
      }

      setStatus('done')
    } catch {
      setStatus('idle')
      setError('Upload failed. Try again.')
    }
  }

  return (
    <form onSubmit={onSubmit} className={cn('space-y-3', className)}>
      <div className="space-y-2">
        <label htmlFor={id} className="font-bold uppercase tracking-wide">
          Upload your CV
        </label>
        <input
          id={id}
          aria-label="Upload your CV"
          type="file"
          accept="application/pdf,.pdf"
          onChange={(e) => {
            const next = e.currentTarget.files?.[0] ?? null
            setFile(next)
            if (!next) {
              setError(null)
              return
            }
            if (!isPdfFile(next)) {
              setError('PDF only. Please upload a PDF.')
              return
            }
            if (next.size > maxSizeBytes) {
              setError('That PDF is too large.')
              return
            }
            setError(null)
          }}
          className="block w-full rounded-xl border-2 border-brand-ink bg-white px-4 py-3 shadow-chunky-sm file:mr-3 file:rounded-lg file:border-2 file:border-brand-ink file:bg-brand-yellow file:px-3 file:py-2 file:text-sm file:font-bold file:uppercase file:tracking-wide hover:bg-brand-cream"
        />
        <p className="text-sm text-brand-ink/70">{helper}</p>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl border-2 border-brand-ink bg-brand-yellow px-4 py-3 font-bold"
        >
          {error}
        </div>
      )}

      <Button type="submit" size="lg" disabled={status === 'uploading'}>
        {status === 'uploading'
          ? 'Sending...'
          : status === 'done'
            ? 'Sent'
            : 'Send CV'}
      </Button>
    </form>
  )
}

