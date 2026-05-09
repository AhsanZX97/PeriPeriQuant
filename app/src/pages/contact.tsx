import { Mail, MessageCircle } from 'lucide-react'
import { Container, Section } from '@/components/ui/section'
import { Card, CardBody, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { DiscordButton } from '@/components/discord-button'
import { siteConfig } from '@/config/site'

export function ContactPage() {
  return (
    <>
      <Section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-flame-radial"
        />
        <Container className="relative max-w-3xl text-center">
          <Badge variant="yellow" className="mx-auto">
            Contact
          </Badge>
          <h1 className="display mt-4 text-5xl md:text-7xl text-brand-red">
            Holler at us
          </h1>
          <p className="mt-6 text-lg text-brand-ink/80 md:text-xl">
            We answer in Discord. We pretend the inbox doesn&rsquo;t exist.
          </p>
        </Container>
      </Section>

      <Section className="pt-0">
        <Container className="max-w-4xl">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="flex flex-col gap-4 bg-brand-red text-white">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border-2 border-white bg-brand-yellow text-brand-ink">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <Badge variant="yellow">Preferred</Badge>
              </div>
              <CardTitle className="text-white">Discord</CardTitle>
              <CardBody className="text-white/90">
                We actually look at it. We argue in it. We celebrate ship-its
                in it.
              </CardBody>
              <DiscordButton variant="yellow" size="lg" />
            </Card>

            <Card className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border-2 border-brand-ink bg-brand-yellow shadow-chunky-sm">
                  <Mail className="h-5 w-5" />
                </span>
                <Badge variant="outline">Fallback</Badge>
              </div>
              <CardTitle>Email (allegedly)</CardTitle>
              <CardBody>
                Drop a line if Discord isn&rsquo;t your speed. We&rsquo;ll
                forward it to ourselves on Discord and reply there.
              </CardBody>
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="inline-flex w-fit items-center gap-2 rounded-xl border-2 border-brand-ink bg-white px-4 py-2 font-bold uppercase tracking-wide shadow-chunky-sm hover:bg-brand-cream"
              >
                <Mail className="h-4 w-4" />
                {siteConfig.contactEmail}
              </a>
            </Card>
          </div>
        </Container>
      </Section>
    </>
  )
}
