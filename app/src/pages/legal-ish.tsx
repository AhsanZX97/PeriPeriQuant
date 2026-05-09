import { ScrollText } from 'lucide-react'
import { Container, Section } from '@/components/ui/section'
import { Badge } from '@/components/ui/badge'
import { Card, CardBody, CardTitle } from '@/components/ui/card'
import { SendCvDialog } from '@/components/cv/send-cv-dialog'

export function LegalIshPage() {
  return (
    <>
      <Section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-flame-radial"
        />
        <Container className="relative max-w-3xl text-center">
          <Badge variant="yellow" className="mx-auto">
            <ScrollText className="h-3.5 w-3.5" /> Legal-ish
          </Badge>
          <h1 className="display mt-4 text-5xl md:text-7xl text-brand-red">
            The Disclaimer
          </h1>
          <p className="mt-6 text-lg text-brand-ink/80 md:text-xl">
            Please read responsibly. Or don&rsquo;t. We aren&rsquo;t lawyers.
          </p>
        </Container>
      </Section>

      <Section className="pt-0">
        <Container className="max-w-3xl">
          <Card className="space-y-5">
            <CardTitle>We are not responsible for:</CardTitle>
            <ul className="space-y-2 text-brand-ink/80">
              <li>· Spicy decisions</li>
              <li>· Market decisions</li>
              <li>· Decisions made while hungry</li>
            </ul>
            <CardBody className="rounded-xl bg-brand-cream p-4 text-brand-ink">
              Nothing here is advice of any kind. Not financial. Not chicken.
              Not even directional.
            </CardBody>
            <p className="font-display text-lg uppercase">
              If you joined for the Discord, congrats &mdash; you understood
              the product.
            </p>
            <SendCvDialog buttonLabel="Send CV" />
          </Card>
        </Container>
      </Section>
    </>
  )
}
