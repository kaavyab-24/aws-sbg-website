// ─────────────────────────────────────────────────────────────────────────────
// EVENTS PAGES  (app/events/page.tsx and the recap pages app/events/[id]/page.tsx)
// The text on the events pages. The events themselves are in content/event-list.ts.
//
// Tip: wrap a word in *asterisks* to show it in the accent colour.
// ─────────────────────────────────────────────────────────────────────────────

import { club } from './club'

// ── 1. Hero (top of /events) ─────────────────────────────────────────────────
export const hero = {
  label: 'Events',
  /** The heading reads: "<before> <rotating word>" then "<after>" on the next line. */
  headingBefore: 'We run',
  /** These words take turns in the heading. Keep them short so they fit on phones. */
  rotatingWords: ['Workshops', 'Speaker Nights', 'Hackathons', 'Study Sprints'],
  headingAfter: 'that launch careers.',
  intro: 'A new event every fortnight during semester, free for members unless we say otherwise.',
  upcomingButton: 'Upcoming events',
  pastButton: 'Past events',
  /** The video playing behind the hero (files in /public/events). */
  backgroundVideo: '/events/events-hero.mp4',
  backgroundVideoPoster: '/events/events-hero-poster.jpg',
}

/** Numbers under the hero. The values come from content/club.ts. */
export const heroStats = [
  { value: `${club.stats.events}+`, label: 'Events & workshops' },
  { value: `${club.stats.members}+`, label: 'Active members' },
  { value: `${club.stats.partners}`, label: 'Industry partners' },
  { value: `${club.stats.longestHackathonHours}h`, label: 'Longest hackathon' },
]

// ── 2. Upcoming events ───────────────────────────────────────────────────────
export const upcomingSection = {
  label: 'Coming up', // small orange line above the heading
  heading: 'Upcoming events',
  posterComingSoon: 'Poster coming soon',
  openBadge: 'Open',
  hybridBadge: 'Hybrid',
  spotsRemaining: 'spots remaining', // shown as "40 spots remaining"
  instagramButton: 'View on Instagram', // falls back to club.links.instagram
}

/**
 * Shown when there are no upcoming events. One message is picked per day,
 * so visitors see a different one on different days. Add or remove freely.
 */
export const noUpcomingEvents = {
  messages: [
    {
      title: "The next one's still in the oven.",
      body: "We're cooking up the next event. Nothing on the calendar yet, but it won't be long.",
    },
    {
      title: "Plot twist: we're planning something big.",
      body: 'No events are scheduled right now. Follow along and be first to hear when the next one drops.',
    },
    {
      title: 'Deploying soon.',
      body: "The next event is still in the pipeline. We'll announce it as soon as it's ready to ship.",
    },
    {
      title: 'Calendar: currently serverless.',
      body: "No events running right now, but we're spinning up the next one. Stay tuned.",
    },
    {
      title: 'Loading next event…',
      body: "We're putting the final touches on something new. Keep an eye on our socials.",
    },
  ],
  instagramButton: 'Follow us on Instagram', // links to club.links.instagram
  pastEventsButton: 'Browse past events',
}

// ── 3. Past events carousel ──────────────────────────────────────────────────
export const pastSection = {
  label: 'Hall of fame',
  heading: 'Past Events',
  /** Desktop-only hint on the right. *Starred* words are shown in the accent colour. */
  hint: 'Drag or use the arrows to browse. Click *Read more* for photos, slides, and recordings.',
  /** Shown above the cards on phones until the visitor swipes. */
  swipeHint: 'Swipe to see more',
  recapButton: 'View recap',
  attended: 'attended', // shown as "120 attended"
}

// ── 4. Membership banner (bottom of /events) ─────────────────────────────────
export const membershipBanner = {
  label: 'Membership',
  heading: ['Join the club,', 'stay in the loop.'], // second line is shown faded
  text:
    'Members get notified whenever we run a workshop, receive exam vouchers to help them sit and pass their AWS certification exams, and get invited to our networking events. Joining is free for all University of Melbourne students.',
  joinButton: 'Join Now', // links to club.links.join
  note: 'Free for all UniMelb students',
}

// ── 5. Recap page for each past event (/events/<id>) ─────────────────────────
export const recapPage = {
  backLink: 'Back to Events',
  attended: 'attended',
  galleryHeading: 'Gallery',
  galleryScrollHint: '— scroll to see all',
  aboutHeading: 'About this event',
  highlightHeading: 'Key highlight',
  resourcesHeading: 'Resources',
  watchRecording: 'Watch recording',
  moreEventsHeading: 'See more events',
  moreEventsText: 'Browse past events and upcoming sessions.',
  allEventsButton: 'All Events',
  joinButton: 'Join the club', // links to club.links.join
}
