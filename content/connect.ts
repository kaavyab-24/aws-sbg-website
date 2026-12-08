// ─────────────────────────────────────────────────────────────────────────────
// CONNECT PAGE  (app/connect/page.tsx)
// The link cards on /connect. The actual web addresses come from content/club.ts,
// so a link only ever needs changing in one place.
//
// • A card with an empty link ('') is hidden until you fill the link in.
// • `featured: true` makes a card full width.
// • `platform` picks the icon: linktree, discord, instagram, youtube, email,
//   linkedin, or link (a generic chain icon).
// ─────────────────────────────────────────────────────────────────────────────

import type { ConnectData } from '@/types/connect'
import { club, emailLink } from './club'

/** Browser tab title and search-result description for /connect. */
export const pageInfo = {
  title: `Connect | ${club.name} ${club.universityShort}`,
  description: `Find the ${club.name} at the ${club.university} on Discord, Instagram, YouTube and more.`,
}

export const connectPage: ConnectData = {
  eyebrow: `${club.name} / ${club.university}`,
  title: 'Find us everywhere.',
  description:
    'Follow along, watch past events, chat with the community or get in touch. Pick whichever works for you.',
  links: [
    {
      id: 'linktree',
      platform: 'linktree',
      label: 'Linktree',
      description: 'Everything in one place: sign-ups, resources and upcoming events.',
      href: club.links.linktree,
      featured: true,
    },
    {
      id: 'discord',
      platform: 'discord',
      label: 'Discord',
      description: 'Join the community, ask questions and hear about events first.',
      href: club.links.discord,
    },
    {
      id: 'instagram',
      platform: 'instagram',
      label: 'Instagram',
      description: 'Photos, event recaps and behind the scenes.',
      href: club.links.instagram,
    },
    {
      id: 'youtube',
      platform: 'youtube',
      label: 'YouTube',
      description: 'Recordings of workshops and talks.',
      href: club.links.youtube,
    },
    {
      id: 'email',
      platform: 'email',
      label: 'Email',
      description: 'For sponsorship, collaborations and general questions.',
      href: emailLink,
    },
  ],
}

/** Shown if every card above is hidden. */
export const noLinksMessage = 'Our links are coming soon.'
