import { CheckCircle2, Sparkles } from 'lucide-react'
import { Container, Section } from '@/components/ui/section'
import { Badge } from '@/components/ui/badge'
import { Card, CardBody, CardTitle } from '@/components/ui/card'
import { SendCvDialog } from '@/components/cv/send-cv-dialog'
import { jobs } from '@/content/jobs'

export function CareersPage() {
  return (
    <>
      <Section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-flame-radial"
        />
        <Container className="relative max-w-3xl text-center">
          <Badge variant="yellow" className="mx-auto">
            Careers
          </Badge>
          <h1 className="display mt-4 text-5xl md:text-7xl text-brand-red">
            Careers at PPP Quant
          </h1>
          <p className="mt-6 text-lg text-brand-ink/80 md:text-xl">
            Want to work here? Great. The interview is: join the Discord.
          </p>
        </Container>
      </Section>

      <Section className="pt-0">
        <Container>
          <div className="mb-8 max-w-2xl">
            <Badge>How we hire</Badge>
            <h2 className="mt-3 display-tight text-4xl">
              Three steps. Possibly two.
            </h2>
          </div>
          <ol className="grid gap-4 md:grid-cols-3">
            {[
              { n: '01', t: 'Join Discord', d: 'There is a button. It is large.' },
              { n: '02', t: 'Say hi', d: 'In #general. Or #random. Or both.' },
              { n: '03', t: 'Pick a task', d: 'Or invent one. We won’t stop you.' },
            ].map((step) => (
              <li
                key={step.n}
                className="surface flex items-start gap-4 p-6"
              >
                <span className="font-display text-3xl text-brand-red">
                  {step.n}
                </span>
                <div>
                  <p className="font-display text-xl uppercase">{step.t}</p>
                  <p className="mt-1 text-brand-ink/70">{step.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section className="pt-0">
        <Container>
          <div className="mb-6 flex items-end justify-between">
            <h2 className="display-tight text-4xl">Open vacancies</h2>
            <Badge variant="red">{jobs.length} open</Badge>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {jobs.map((job) => (
              <Card key={job.id} className="flex flex-col gap-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border-2 border-brand-ink bg-brand-yellow text-3xl shadow-chunky-sm">
                    <span aria-hidden>{job.emoji}</span>
                  </div>
                  <div className="space-y-1">
                    <Badge variant="outline">Vacancy</Badge>
                    <CardTitle>{job.title}</CardTitle>
                    <p className="text-brand-ink/70">{job.tagline}</p>
                  </div>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <p className="font-display text-xs uppercase tracking-widest text-brand-red">
                      You will probably
                    </p>
                    <ul className="mt-2 space-y-2">
                      {job.youWill.map((item) => (
                        <li key={item} className="flex gap-2 text-sm">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-display text-xs uppercase tracking-widest text-brand-ink/60">
                      Nice if you
                    </p>
                    <ul className="mt-2 space-y-2">
                      {job.niceIf.map((item) => (
                        <li key={item} className="flex gap-2 text-sm">
                          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow-dark" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <CardBody className="rounded-xl border-2 border-dashed border-brand-ink/30 bg-brand-cream p-4">
                  <span className="font-display text-xs uppercase tracking-widest text-brand-ink/60">
                    How to apply
                  </span>
                  <p className="mt-1 text-brand-ink">{job.apply}</p>
                </CardBody>

                <SendCvDialog buttonLabel={`Send CV for ${job.title}`} />
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="surface bg-brand-yellow p-10 text-center md:p-14">
            <h2 className="display-tight text-3xl md:text-5xl">
              Don&rsquo;t see your role?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-brand-ink/80">
              We invent roles all the time. Pitch us in Discord with a meme,
              a screenshot, or pure confidence.
            </p>
            <div className="mt-6 flex justify-center">
              <SendCvDialog buttonLabel="Send CV" />
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}
