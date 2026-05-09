import { ArrowRight, Flame, Rocket, Sparkles, TrendingUp } from 'lucide-react'
import { Section, Container } from '@/components/ui/section'
import { Card, CardBody, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { InternalLinkButton } from '@/components/ui/link-button'
import { SendCvDialog } from '@/components/cv/send-cv-dialog'
import logo from '@/assets/logo.png'

export function HomePage() {
  return (
    <>
      {/* Hero */}
      <Section bleed className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-flame-radial"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-brand-yellow/30 blur-3xl"
        />
        <Container className="relative">
          <div className="grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6">
              <Badge variant="yellow" className="animate-wiggle">
                <Flame className="h-3.5 w-3.5" /> Now serving spicy vibes
              </Badge>
              <h1 className="display text-5xl leading-[0.95] sm:text-6xl md:text-7xl lg:text-8xl text-brand-red">
                Pepe&rsquo;s
                <br />
                <span className="text-brand-ink">Peri Peri</span>
                <br />
                <span className="text-brand-yellow [text-shadow:3px_3px_0_#1A0B0B]">
                  Quant.
                </span>
              </h1>
              <p className="max-w-xl text-lg text-brand-ink/80 md:text-xl">
                Quant vibes. Peri-peri energy. Surprisingly clickable. The
                whole point of this website is to send you somewhere fun.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <SendCvDialog buttonLabel="Send CV" />
                <InternalLinkButton to="/team" variant="outline" size="xl">
                  Meet the team <ArrowRight className="h-4 w-4" />
                </InternalLinkButton>
              </div>
              <div className="flex flex-wrap items-center gap-2 pt-4 text-xs font-bold uppercase tracking-widest text-brand-ink/60">
                <span>Vibe-coded</span>
                <span>·</span>
                <span>Memecoin certified</span>
                <span>·</span>
                <span>Pro Clubs ready</span>
              </div>
            </div>

            <div className="relative">
              <div
                aria-hidden
                className="absolute inset-0 -z-10 rotate-3 rounded-[2rem] bg-brand-red"
              />
              <div className="surface relative grid place-items-center rounded-[2rem] p-6 md:p-10 animate-float">
                <img
                  src={logo}
                  alt="Pepe's Peri Peri Quant"
                  className="w-full max-w-md drop-shadow-[0_10px_0_rgba(26,11,11,0.15)]"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 hidden md:block">
                <Badge variant="red">
                  <Sparkles className="h-3.5 w-3.5" /> Charts go up
                </Badge>
              </div>
              <div className="absolute -top-4 -left-4 hidden md:block">
                <Badge variant="yellow">
                  <Rocket className="h-3.5 w-3.5" /> To the moon
                </Badge>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* What we do */}
      <Section>
        <Container>
          <div className="mb-10 max-w-2xl space-y-3">
            <Badge>What we do</Badge>
            <h2 className="display-tight text-4xl md:text-5xl">
              Three things, with conviction.
            </h2>
            <p className="text-brand-ink/70">
              We do them with charts, with chicken energy, and with the
              irrational confidence of a Sunday-league striker.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl border-2 border-brand-ink bg-brand-yellow shadow-chunky-sm">
                <TrendingUp className="h-5 w-5" />
              </div>
              <CardTitle>Memecoins, mastered</CardTitle>
              <CardBody className="mt-2">
                Charts go up, vibes go up. Sometimes both at the same time.
              </CardBody>
            </Card>
            <Card>
              <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl border-2 border-brand-ink bg-brand-red text-white shadow-chunky-sm">
                <Flame className="h-5 w-5" />
              </div>
              <CardTitle>Greatest Pro Clubs team*</CardTitle>
              <CardBody className="mt-2">
                *Allegedly. But confidently. The asterisk is part of the
                culture.
              </CardBody>
            </Card>
            <Card>
              <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl border-2 border-brand-ink bg-brand-ink text-brand-yellow shadow-chunky-sm">
                <Sparkles className="h-5 w-5" />
              </div>
              <CardTitle>Best vibe coders</CardTitle>
              <CardBody className="mt-2">
                Ship it. Then ship it again. Then ship a button that ships it
                for you.
              </CardBody>
            </Card>
          </div>
        </Container>
      </Section>

      {/* Why we exist */}
      <Section className="bg-brand-ink text-brand-cream">
        <Container>
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div className="space-y-4">
              <Badge variant="yellow">Why we exist</Badge>
              <h2 className="display-tight text-4xl md:text-5xl text-brand-yellow">
                It&rsquo;s a Discord gateway in a trench coat.
              </h2>
              <p className="text-brand-cream/80 text-lg">
                We made a website so you&rsquo;d feel comfortable clicking the
                button. The button takes you to Discord. That&rsquo;s the
                whole bit, and we&rsquo;re committed to it.
              </p>
              <ul className="space-y-2 text-brand-cream/80">
                <li>· Memes that don&rsquo;t outstay their welcome</li>
                <li>· Friends that probably will</li>
                <li>· A community that ships things just to see what happens</li>
              </ul>
            </div>
            <Card className="bg-brand-red text-white">
              <CardTitle className="text-white">How to join</CardTitle>
              <ol className="mt-4 space-y-3 text-base">
                <li className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-white bg-brand-yellow text-brand-ink font-display">
                    1
                  </span>
                  Click the button below.
                </li>
                <li className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-white bg-brand-yellow text-brand-ink font-display">
                    2
                  </span>
                  Say hi in #general.
                </li>
                <li className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-white bg-brand-yellow text-brand-ink font-display">
                    3
                  </span>
                  Stay for the vibes. Or the chaos. Both work.
                </li>
              </ol>
              <div className="mt-6">
                <SendCvDialog buttonLabel="Send CV" />
              </div>
            </Card>
          </div>
        </Container>
      </Section>

      {/* Big CTA */}
      <Section>
        <Container>
          <div className="surface relative overflow-hidden bg-brand-yellow p-10 text-center md:p-16">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(45deg, #1A0B0B 0 2px, transparent 2px 14px)',
              }}
            />
            <div className="relative space-y-4">
              <h2 className="display-tight text-4xl md:text-6xl">
                The button is right there.
              </h2>
              <p className="mx-auto max-w-xl text-brand-ink/80">
                We made it big. We made it red. We made it spicy. Whatever
                you&rsquo;re looking for in a website, the answer is probably
                Discord.
              </p>
              <div className="flex justify-center pt-2">
                <SendCvDialog buttonLabel="Send CV" />
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}
