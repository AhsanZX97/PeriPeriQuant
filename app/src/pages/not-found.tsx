import { Container, Section } from '@/components/ui/section'
import { Badge } from '@/components/ui/badge'
import { InternalLinkButton } from '@/components/ui/link-button'
import { DiscordButton } from '@/components/discord-button'

export function NotFoundPage() {
  return (
    <Section className="relative overflow-hidden" bleed>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-flame-radial"
      />
      <Container className="relative max-w-2xl text-center">
        <Badge variant="yellow" className="mx-auto">
          404
        </Badge>
        <h1 className="display mt-4 text-7xl md:text-9xl text-brand-red">
          Oh cluck.
        </h1>
        <p className="mt-6 text-lg text-brand-ink/80 md:text-xl">
          The page you&rsquo;re looking for has flown the coop. Try one of
          these instead.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <InternalLinkButton to="/" size="lg">
            Back to home
          </InternalLinkButton>
          <DiscordButton variant="yellow" size="lg" />
        </div>
      </Container>
    </Section>
  )
}
