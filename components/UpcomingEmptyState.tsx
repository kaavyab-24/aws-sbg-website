// components/UpcomingEmptyState.tsx
import { ClockIcon, ArrowRightIcon } from '@phosphor-icons/react/dist/ssr'
import AnimatedSection from '@/components/AnimatedSection'
import { club } from '@/content/club'
import { noUpcomingEvents } from '@/content/events'

// The messages and button text live in content/events.ts (noUpcomingEvents).
const quips = noUpcomingEvents.messages

// Same quip all day (no flicker on refresh), a different one each day.
function quipForToday() {
  const day = Math.floor(Date.now() / 86_400_000)
  return quips[day % quips.length]
}

export default function UpcomingEmptyState() {
  const quip = quipForToday()

  return (
    <AnimatedSection>
      <div className="border-default relative overflow-hidden rounded-2xl p-10 text-center md:p-14">
        <div className="icon-chip mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-xl">
          <ClockIcon size={22} className="text-accent" />
        </div>

        <h3 className="mb-3 text-2xl font-bold tracking-tighter text-primary md:text-3xl">
          {quip.title}
        </h3>
        <p className="mx-auto mb-8 max-w-[52ch] text-sm leading-relaxed text-muted md:text-base">
          {quip.body}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={club.links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-accent inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold active:scale-[0.98]"
          >
            {noUpcomingEvents.instagramButton} <ArrowRightIcon size={15} weight="bold" />
          </a>
          <a
            href="#past"
            className="btn-ghost inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold"
          >
            {noUpcomingEvents.pastEventsButton}
          </a>
        </div>
      </div>
    </AnimatedSection>
  )
}
