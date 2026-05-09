import { Heart, Rocket, TrendingUp, ChartCandlestick, Code, Trophy } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Container, Section } from '@/components/ui/section'
import { Card, CardBody, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { SendCvDialog } from '@/components/cv/send-cv-dialog'

type Value = { icon: LucideIcon; title: string; body: string }
const values: Value[] = [
  {
    icon: Heart,
    title: 'Hustla mindset',
    body: 'We move. Then we move again. Then we screenshot it.',
  },
  {
    icon: TrendingUp,
    title: 'We love the customers',
    body: 'You’re the customer. The customer is loved.',
  },
  {
    icon: Rocket,
    title: 'To the moon',
    body: 'Quarterly objective. Weekly aspiration. Daily greeting.',
  },
]

type KnownFor = { icon: LucideIcon; title: string; body: string }
const knownFor: KnownFor[] = [
  {
    icon: ChartCandlestick,
    title: 'Memecoin mastery',
    body: 'Charts go up, vibes go up. Sometimes the two are correlated.',
  },
  {
    icon: Trophy,
    title: 'Greatest Pro Clubs team',
    body: 'Allegedly, but confidently. The opps know.',
  },
  {
    icon: Code,
    title: 'Best vibe code developers',
    body: 'Ship it, then ship it again. Refactor in the group chat later.',
  },
]

export function AboutPage() {
  return (
    <>
      <Section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-flame-radial"
        />
        <Container className="relative max-w-3xl text-center">
          <Badge variant="yellow" className="mx-auto">
            About us
          </Badge>
          <h1 className="display mt-4 text-5xl md:text-7xl text-brand-red">
            About Pepe&rsquo;s Peri Peri Quant
          </h1>
          <p className="mt-6 text-lg text-brand-ink/80 md:text-xl">
            We&rsquo;re Pepe&rsquo;s Peri Peri Quant: memecoin masters, FIFA
            Pro Clubs menace, and vibe-coded web enjoyers. We do this for fun.
            We do it on purpose. We do it loudly.
          </p>
        </Container>
      </Section>

      <Section className="pt-0">
        <Container>
          <div className="mb-8 max-w-2xl space-y-2">
            <Badge>Our values</Badge>
            <h2 className="display-tight text-4xl">Three rules. We follow two.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {values.map(({ icon: Icon, title, body }) => (
              <Card key={title}>
                <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl border-2 border-brand-ink bg-brand-yellow shadow-chunky-sm">
                  <Icon className="h-5 w-5" />
                </div>
                <CardTitle>{title}</CardTitle>
                <CardBody className="mt-2">{body}</CardBody>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-brand-ink text-brand-cream">
        <Container>
          <div className="mb-8 max-w-2xl space-y-2">
            <Badge variant="yellow">We&rsquo;re known for</Badge>
            <h2 className="display-tight text-4xl text-brand-yellow">
              The receipts (we don&rsquo;t have receipts).
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {knownFor.map(({ icon: Icon, title, body }) => (
              <Card key={title} className="bg-brand-red text-white">
                <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl border-2 border-white bg-brand-yellow text-brand-ink shadow-chunky-sm">
                  <Icon className="h-5 w-5" />
                </div>
                <CardTitle className="text-white">{title}</CardTitle>
                <CardBody className="mt-2 text-white/90">{body}</CardBody>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="surface flex flex-col items-start gap-4 p-8 md:flex-row md:items-center md:justify-between md:p-10">
            <div>
              <p className="font-display text-xs uppercase tracking-widest text-brand-ink/60">
                Disclaimer
              </p>
              <p className="mt-2 text-lg font-bold">
                Not financial advice. Not chicken advice.
              </p>
            </div>
            <SendCvDialog buttonLabel="Send CV" />
          </div>
        </Container>
      </Section>
    </>
  )
}
