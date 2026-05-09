import { MessageCircle } from 'lucide-react'
import { Container, Section } from '@/components/ui/section'
import { Card, CardBody, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { SendCvDialog } from '@/components/cv/send-cv-dialog'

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
            Send your CV below or find us on Discord.
          </p>
        </Container>
      </Section>

      <Section className="pt-0">
        <Container className="max-w-xl">
          <Card className="flex flex-col gap-4 bg-brand-red text-white">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border-2 border-white bg-brand-yellow text-brand-ink">
                <MessageCircle className="h-5 w-5" />
              </span>
              <Badge variant="yellow">Discord</Badge>
            </div>
            <CardTitle className="text-white">Get in touch</CardTitle>
            <CardBody className="text-white/90">
              We actually look at Discord. We argue in it. We celebrate
              ship-its in it.
            </CardBody>
            <SendCvDialog buttonLabel="Send CV" />
          </Card>
        </Container>
      </Section>
    </>
  )
}
