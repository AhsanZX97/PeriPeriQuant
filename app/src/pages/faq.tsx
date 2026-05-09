import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Container, Section } from '@/components/ui/section'
import { Badge } from '@/components/ui/badge'
import { DiscordButton } from '@/components/discord-button'
import { faqs } from '@/content/faqs'
import { cn } from '@/lib/utils'

export function FAQPage() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <>
      <Section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-flame-radial"
        />
        <Container className="relative max-w-3xl text-center">
          <Badge variant="yellow" className="mx-auto">
            FAQ
          </Badge>
          <h1 className="display mt-4 text-5xl md:text-7xl text-brand-red">
            Frequently Asked.
          </h1>
          <p className="mt-6 text-lg text-brand-ink/80 md:text-xl">
            Honest answers, lightly seasoned.
          </p>
        </Container>
      </Section>

      <Section className="pt-0">
        <Container className="max-w-3xl">
          <div className="surface divide-y-2 divide-brand-ink overflow-hidden p-0">
            {faqs.map((faq, idx) => {
              const isOpen = open === idx
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className={cn(
                      'flex w-full items-center justify-between gap-4 px-5 py-5 text-left font-display text-lg uppercase tracking-tight transition-colors md:px-7 md:text-xl',
                      isOpen ? 'bg-brand-yellow' : 'hover:bg-brand-cream',
                    )}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={cn(
                        'h-5 w-5 shrink-0 transition-transform',
                        isOpen && 'rotate-180',
                      )}
                    />
                  </button>
                  {isOpen && (
                    <div className="bg-white px-5 pb-6 pt-1 text-brand-ink/80 md:px-7">
                      {faq.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          <div className="mt-10 flex justify-center">
            <DiscordButton size="lg" label="Ask on Discord" />
          </div>
        </Container>
      </Section>
    </>
  )
}
