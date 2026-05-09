import { Container, Section } from '@/components/ui/section'
import { Badge } from '@/components/ui/badge'
import { SendCvDialog } from '@/components/cv/send-cv-dialog'
import { team } from '@/content/team'
import { cn } from '@/lib/utils'

export function TeamPage() {
  return (
    <>
      <Section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-flame-radial"
        />
        <Container className="relative max-w-3xl text-center">
          <Badge variant="yellow" className="mx-auto">
            Meet the team
          </Badge>
          <h1 className="display mt-4 text-5xl md:text-7xl text-brand-red">
            The Hot Sauce Trio
          </h1>
          <p className="mt-6 text-lg text-brand-ink/80 md:text-xl">
            The leadership behind the sauce, the charts, and the commits.
          </p>
        </Container>
      </Section>

      <Section className="pt-0">
        <Container>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {team.map((member, idx) => (
              <article
                key={member.id}
                className={cn(
                  'group relative rounded-2xl border-2 border-brand-ink p-6 shadow-chunky transition-transform hover:-translate-y-1',
                  member.accent === 'red'
                    ? 'bg-brand-red text-white'
                    : 'bg-brand-yellow text-brand-ink',
                )}
              >
                <div className="absolute right-4 top-4">
                  <Badge variant={member.accent === 'red' ? 'yellow' : 'red'}>
                    #{String(idx + 1).padStart(2, '0')}
                  </Badge>
                </div>
                <div className="aspect-square overflow-hidden rounded-xl border-2 border-brand-ink bg-white shadow-chunky-sm">
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="mt-5 space-y-1">
                  <p
                    className={cn(
                      'font-display text-xs uppercase tracking-widest',
                      member.accent === 'red'
                        ? 'text-brand-yellow'
                        : 'text-brand-red',
                    )}
                  >
                    {member.role}
                  </p>
                  <h3 className="font-display text-3xl uppercase leading-none">
                    {member.name}
                  </h3>
                </div>
                <p
                  className={cn(
                    'mt-3 text-base',
                    member.accent === 'red' ? 'text-white/90' : 'text-brand-ink/80',
                  )}
                >
                  {member.bio}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="surface flex flex-col items-start gap-4 p-8 md:flex-row md:items-center md:justify-between md:p-10">
            <div>
              <p className="font-display text-xs uppercase tracking-widest text-brand-ink/60">
                Want to meet them?
              </p>
              <p className="mt-2 text-lg font-bold">
                They&rsquo;re hanging out in Discord. Slide in.
              </p>
            </div>
            <SendCvDialog buttonLabel="Send CV" />
          </div>
        </Container>
      </Section>
    </>
  )
}
