import Image from 'next/image'
import Link from 'next/link'
import { MapPinIcon, UsersIcon, ArrowRightIcon, ClockIcon } from '@phosphor-icons/react/dist/ssr'
import AnimatedSection from '@/components/AnimatedSection'
import HeroEventWords from '@/components/HeroEventWords'
import EventCarousel from '@/components/EventCarousel'
import UpcomingEmptyState from '@/components/UpcomingEmptyState'
import HighlightedText from '@/components/HighlightedText'
import { club } from '@/content/club'
import { pastEvents, upcomingEvents } from '@/content/event-list'
import { hero, heroStats, upcomingSection, pastSection, membershipBanner } from '@/content/events'
import { getUpcomingEvents } from './upcoming'

// All the text on this page lives in content/events.ts,
// and the events themselves in content/event-list.ts.

// Re-check the date every hour so events that have passed drop off the page
// without needing a redeploy.
export const revalidate = 3600

function CategoryBadge({ label, tone }: { label: string; tone: string }) {
  return <span className={`badge badge-tone tone-${tone}`}>{label}</span>
}

export default function EventsPage() {
  // Hides events whose date has passed (Melbourne time) and sorts soonest-first.
  const upcoming = getUpcomingEvents(upcomingEvents)

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────────────── */}
      <section className="hero-events-bg relative pt-40 pb-28 grid-bg overflow-hidden">
        {/* Background reel from our events — muted, looping, decorative */}
        <video
          className="events-hero-video absolute inset-0 w-full h-full object-cover pointer-events-none"
          src={hero.backgroundVideo}
          poster={hero.backgroundVideoPoster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
        <div className="events-hero-video-overlay absolute inset-0 pointer-events-none" />
        <div className="bottom-fade absolute bottom-0 left-0 right-0 h-32 pointer-events-none" />

        {/* Ambient orbs */}
        <div className="events-hero-orb-left absolute pointer-events-none" />
        <div className="events-hero-orb-right absolute pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          {/* Hero copy: heading + CTA + stats */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">

            <div className="flex-1 min-w-0 w-full">
              <AnimatedSection>
                <p className="text-xs font-semibold uppercase tracking-widest mb-6 text-accent">
                  {hero.label}
                </p>
              </AnimatedSection>

              <AnimatedSection delay={0.06}>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-[1.05] max-w-4xl mb-6 text-primary">
                  {hero.headingBefore}&nbsp;
                  <HeroEventWords words={hero.rotatingWords} />
                  <br />
                  <span className="text-muted">{hero.headingAfter}</span>
                </h1>
              </AnimatedSection>

              <AnimatedSection delay={0.12}>
                <p className="text-base leading-relaxed max-w-[52ch] text-secondary mb-10">
                  {hero.intro}
                </p>
              </AnimatedSection>

              <AnimatedSection delay={0.18}>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="#upcoming"
                    className="btn-accent inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm active:scale-[0.98]"
                  >
                    {hero.upcomingButton} <ArrowRightIcon size={15} weight="bold" />
                  </Link>
                  <Link
                    href="#past"
                    className="btn-ghost inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm"
                  >
                    {hero.pastButton}
                  </Link>
                </div>
              </AnimatedSection>

              {/* Stats strip */}
              <AnimatedSection delay={0.26}>
                <div className="mt-16 flex flex-wrap gap-x-10 gap-y-4">
                  {heroStats.map(s => (
                    <div key={s.label}>
                      <p className="text-2xl font-bold tracking-tighter text-primary font-mono">
                        {s.value}
                      </p>
                      <p className="text-xs text-muted mt-0.5">{s.label}</p>
                    </div>
                  ))}
                </div>
              </AnimatedSection>
            </div>

          </div>
        </div>
      </section>
      
     {/* ── Upcoming Events ──────────────────────────────────────────────────── */}
      <section id="upcoming" className="py-24 scroll-mt-nav max-w-7xl mx-auto px-6">
        <AnimatedSection>
          <div className="mb-12">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest mb-3 text-accent">
              <span className="bg-accent w-2 h-2 rounded-full animate-pulse" />
              {upcomingSection.label}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-primary">{upcomingSection.heading}</h2>
          </div>
        </AnimatedSection>

        {upcoming.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 py-4 px-2">
            {upcoming.map((event, i) => (
              <AnimatedSection key={event.id} delay={i * 0.1} className="h-full">
                <div className={`upcoming-card-outer tone-${event.categoryTone}`}>
                  <div className={`upcoming-event-card tone-${event.categoryTone}`}>
                    <div className="upcoming-event-card-inner">
                      {/* Poster */}
                      <div className="event-poster-slot">
                        {event.posterUrl ? (
                          <Image
                            src={event.posterUrl}
                            alt={event.title}
                            fill
                            className="object-contain"
                            sizes="(max-width: 768px) 100vw, 50vw"
                          />
                        ) : (
                          <div className="event-poster-label">
                            <span className="text-xs font-mono font-semibold uppercase tracking-widest opacity-60">
                              {event.category}
                            </span>
                            <span className="text-[10px] opacity-40">{upcomingSection.posterComingSoon}</span>
                          </div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="p-6 flex flex-col flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                          <CategoryBadge label={event.category} tone={event.categoryTone} />
                          <span className="font-mono text-xs text-muted">{event.date}</span>
                          <span className="badge badge-tone tone-green">{upcomingSection.openBadge}</span>
                          {event.isHybrid && (
                            <span className="badge badge-tone tone-blue">{upcomingSection.hybridBadge}</span>
                          )}
                        </div>

                        <h3 className="text-lg font-semibold tracking-tight mb-2 text-primary leading-snug">
                          {event.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-muted mb-4 line-clamp-3">
                          {event.description}
                        </p>

                        <div className="space-y-1.5 mb-5">
                          {[
                            { icon: ClockIcon,  text: event.time },
                            { icon: MapPinIcon, text: event.location },
                            { icon: UsersIcon,  text: `${event.spotsLeft} ${upcomingSection.spotsRemaining}` },
                          ].map(({ icon: Icon, text }) => (
                            <div key={text} className="flex items-center gap-2 text-xs text-muted">
                              <Icon size={12} />{text}
                            </div>
                          ))}
                        </div>

                        <div className="mt-auto">
                          <a
                            href={event.instagramUrl ?? club.links.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-accent inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm active:scale-[0.98]"
                          >
                            {upcomingSection.instagramButton} <ArrowRightIcon size={14} weight="bold" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        ) : (
          <UpcomingEmptyState />
        )}
      </section>                

      {/* ── Past Events Carousel ─────────────────────────────────────────────── */}
      <section id="past" className="py-24 scroll-mt-nav border-t-default bg-overlay-30">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection>
            <div className="flex items-end justify-between gap-4 mb-12">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest mb-3 text-accent">
                  {pastSection.label}
                </p>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-primary">
                  {pastSection.heading}
                </h2>
              </div>
              <p className="text-sm text-muted hidden md:block max-w-[36ch] text-right">
                <HighlightedText text={pastSection.hint} />
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.08}>
            <EventCarousel events={pastEvents} />
          </AnimatedSection>
        </div>
      </section>

      

      {/* ── Register CTA ─────────────────────────────────────────────────────── */}
      <section className="py-24 border-t-default">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection>
            <div className="register-cta-card relative overflow-hidden rounded-2xl p-10 md:p-14">
              <div className="cta-banner-orb absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none" />
              <div className="relative z-10 max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-widest mb-4 text-accent">
                  {membershipBanner.label}
                </p>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-4 text-primary">
                  {membershipBanner.heading[0]}<br />
                  <span className="text-muted">{membershipBanner.heading[1]}</span>
                </h2>
                <p className="text-sm leading-relaxed text-secondary mb-8 max-w-[52ch]">
                  {membershipBanner.text}
                </p>
                <div className="flex flex-wrap gap-3 items-center">
                  <Link
                    href={club.links.join} target="_blank" rel="noopener noreferrer"
                    className="btn-accent inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm active:scale-[0.98]"
                  >
                    {membershipBanner.joinButton} <ArrowRightIcon size={15} weight="bold" />
                  </Link>
                  <span className="text-xs text-muted">{membershipBanner.note}</span>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

    </>
  )
}
