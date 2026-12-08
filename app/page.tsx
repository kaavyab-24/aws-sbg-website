import { Fragment } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Certificate,
  Users,
  Cpu,
  Handshake,
} from "@phosphor-icons/react/dist/ssr";
import HeroVisualLazy from "@/components/HeroVisualLazy";
import AnimatedSection from "@/components/AnimatedSection";
import CountUp from "@/components/CountUp";
import HomeVideoCarouselLazy from "@/components/HeroVideoCarouselLazy";
import HighlightedText from "@/components/HighlightedText";
import { club } from "@/content/club";
import {
  hero,
  iconStripTop,
  iconStripBottom,
  videoSection,
  whyJoin,
  statsStrip,
  finalBanner,
} from "@/content/home";

// All the text on this page lives in content/home.ts.

// Icons the "Why join" cards can use (the `icon` value in content/home.ts).
const featureIcons = {
  certificate: Certificate,
  labs: Cpu,
  people: Users,
  handshake: Handshake,
};

export default function HomePage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative md:min-h-[80dvh] flex flex-col items-center justify-center md:justify-start overflow-hidden pt-20 md:pt-2 pb-12 animated-gradient">
        {/* Soft dark vignette to keep text legible over the moving gradient */}
        <div
          className="home-hero-vignette absolute inset-0 pointer-events-none"
        />
        <AnimatedSection
          delay={0.1}
          className="flex justify-center w-full relative z-10"
        >
          <HeroVisualLazy />
        </AnimatedSection>

        <AnimatedSection delay={0.25} className="w-full relative z-10">
          <div className="flex flex-col items-center text-center px-6 mt-8">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3 text-accent">
              {hero.label}
            </p>
            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-[1.05] mb-6 text-primary"
            >
              {hero.heading}
            </h1>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href={club.links.join} target="_blank" rel="noopener noreferrer"
                className="btn-accent flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm active:scale-[0.98]"
              >
                {hero.joinButton} <ArrowRight size={16} weight="bold" />
              </Link>
              <Link
                href="/events"
                className="btn-ghost flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-sm"
              >
                {hero.eventsButton}
              </Link>
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* ── Icon Marquee (reverse) ─────────────────────────────────────── */}
      <section
        className="py-4 overflow-hidden border-t-default border-b-default bg-overlay-50"
      >
        <div className="animate-marquee-reverse whitespace-nowrap flex items-center">
          {[...iconStripTop, ...iconStripTop].map((name, i) => (
            <span key={i} className="inline-flex items-center mx-6 shrink-0">
              <Image
                src={`/aws-icons/${name}.png`}
                alt={name}
                width={56}
                height={56}
                className="rounded-xl brightness-125 saturate-150"
              />
            </span>
          ))}
        </div>
      </section>

      {/* ── Event Video Carousel ───────────────────────────────────────── */}
      <section id="in-action" className="py-24 scroll-mt-nav border-t-default bg-overlay-30">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection>
            <div className="flex items-end justify-between gap-4 mb-12">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest mb-3 text-accent">
                  {videoSection.label}
                </p>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-primary">
                  {videoSection.heading}
                </h2>
              </div>
              <Link
                href="/events#past"
                className="btn-ghost hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm"
              >
                {videoSection.allEventsButton} <ArrowRight size={14} weight="bold" />
              </Link>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.08}>
            <HomeVideoCarouselLazy />
          </AnimatedSection>
        </div>
      </section>

      {/* ── Marquee ──────────────────────────────────────────────────────── */}
      <section
        className="py-4 overflow-hidden border-t-default border-b-default bg-overlay-50"
      >
        <div className="animate-marquee whitespace-nowrap flex items-center">
          {[...iconStripBottom, ...iconStripBottom].map((name, i) => (
            <span key={i} className="inline-flex items-center mx-6 shrink-0">
              <Image
                src={`/aws-icons/${name}.png`}
                alt={name}
                width={56}
                height={56}
                className="rounded-xl brightness-125 saturate-150"
              />
            </span>
          ))}
        </div>
      </section>

      {/* ── Features ─────────────────────────────────────────────────────── */}
      <section className="py-28 max-w-7xl mx-auto px-6">
        <AnimatedSection>
          <div className="mb-16">
              <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-accent">
                <span className="h-px w-9 bg-accent" />
                {whyJoin.label}
              </p>
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-[-0.045em] leading-[1.02] text-primary">
                  {whyJoin.heading.map((line, i) => (
                    <Fragment key={line}>
                      {i > 0 && <br />}
                      <HighlightedText text={line} />
                    </Fragment>
                  ))}
                </h2>
          </div>
        </AnimatedSection>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {whyJoin.cards.map((feat, i) => {
            const Icon = featureIcons[feat.icon];
            return (
              <AnimatedSection key={feat.title} delay={i * 0.08}>
                <div
                  className="card-interactive card-glow h-full p-8 rounded-2xl bg-card border-default"
                >
                  <div
                    className="icon-chip w-10 h-10 rounded-xl flex items-center justify-center mb-6"
                  >
                    <Icon
                      size={20}
                      weight="duotone"
                      className="text-accent"
                    />
                  </div>
                  <h3
                    className="text-lg font-semibold mb-3 tracking-tight text-primary"
                  >
                    {feat.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-muted"
                  >
                    {feat.description}
                  </p>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </section>

      {/* ── Stats ────────────────────────────────────────────────────────── */}
      <section
        className="py-20 border-t-default border-b-default bg-overlay-40"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {statsStrip.map((s, i) => (
              <AnimatedSection key={s.label} delay={i * 0.07}>
                <div>
                  <p
                    className="text-4xl md:text-5xl font-bold tracking-tighter tabular-nums mb-2 text-primary"
                  >
                    <CountUp target={s.value} suffix={s.suffix} />
                  </p>
                  <p className="text-sm text-muted">
                    {s.label}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────────────────────────────── */}
      <section className="py-32 max-w-7xl mx-auto px-6">
        <AnimatedSection>
          <div
            className="cta-banner relative overflow-hidden rounded-3xl p-12 md:p-16"
          >
            <div
              className="cta-banner-orb absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none"
            />
            <div className="relative z-10 max-w-[56ch]">
              <p
                className="text-xs font-semibold uppercase tracking-widest mb-4 text-accent"
              >
                {finalBanner.label}
              </p>
              <h2
                className="text-4xl md:text-5xl font-bold tracking-tighter leading-tight mb-6 text-primary"
              >
                {finalBanner.heading.map((line, i) => (
                  <Fragment key={line}>
                    {i > 0 && <br />}
                    {line}
                  </Fragment>
                ))}
              </h2>
              <p
                className="text-base leading-relaxed mb-10 text-secondary"
              >
                {finalBanner.text}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href={club.links.join} target="_blank" rel="noopener noreferrer"
                  className="btn-accent flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm active:scale-[0.98]"
                >
                  {finalBanner.joinButton} <ArrowRight size={16} weight="bold" />
                </Link>
                <Link
                  href="/events"
                  className="btn-ghost flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-sm"
                >
                  {finalBanner.eventsButton}
                </Link>
                <span className="text-xs text-muted">{finalBanner.note}</span>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </section>
    </>
  );
}
