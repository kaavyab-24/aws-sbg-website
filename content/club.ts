// ─────────────────────────────────────────────────────────────────────────────
// CLUB INFO
// The club's name, contact details, social links and headline numbers.
// These are used on every page, so change them here and the whole site updates.
// ─────────────────────────────────────────────────────────────────────────────

export const club = {
  // ── Name ─────────────────────────────────────────────────────────────────
  /** Shown in the navbar, footer and browser tab. */
  name: 'AWS Student Builder Group',
  university: 'University of Melbourne',
  /** Short university name, shown next to the club name in the navbar. */
  universityShort: 'UniMelb',
  /** One-line description used in the footer and in search results. */
  tagline: 'Building the next generation of cloud engineers, architects, and innovators.',

  // ── Logo ─────────────────────────────────────────────────────────────────
  /** File inside the /public folder. */
  logo: '/club-logo.gif',

  // ── Contact ──────────────────────────────────────────────────────────────
  email: 'awscloudclubunimelb@gmail.com',
  /** Each item is one line of the address in the footer. */
  address: ['Engineering Building', 'University of Melbourne', 'Parkville VIC 3010'],

  // ── Links ────────────────────────────────────────────────────────────────
  links: {
    /** Where every "Join" button on the site goes (UMSU club sign-up). */
    join: 'https://umsu.unimelb.edu.au/buddy-up/clubs/clubs-listing/join/10595/',
    instagram: 'https://www.instagram.com/awsunimelb/',
    youtube: 'https://www.youtube.com/@AWS-Unimelb',
    linktree: 'https://linktr.ee/awscloudclubunimelb',
    /** Replace with the real invite link when the server is ready. */
    discord: 'https://discord.gg/w5StxFZ3qz',
  },

  // ── Numbers ──────────────────────────────────────────────────────────────
  // Shown in the stats strips on the home and events pages and in some
  // sentences. Update them here only; every page reads them from here.
  stats: {
    members: 50,
    events: 30,
    certifications: 10,
    partners: 3,
    longestHackathonHours: 48,
  },

  // ── Footer small print ───────────────────────────────────────────────────
  affiliation: [
    'Affiliated with the University of Melbourne Student Union.',
    'AWS Cloud Club Partner Program.',
  ],
  disclaimer: 'Not affiliated with Amazon Web Services, Inc.',

  // ── Search engines ───────────────────────────────────────────────────────
  seoKeywords: [
    'AWS',
    'Cloud Computing',
    'University of Melbourne',
    'Cloud Club',
    'Amazon Web Services',
  ],
}

// ── Built from the values above (no need to edit) ───────────────────────────
export const siteTitle = `${club.name} — ${club.university}`
export const siteDescription = `The official ${club.name} at the ${club.university}. ${club.tagline}`
export const emailLink = `mailto:${club.email}`
export const copyright = `${new Date().getFullYear()} ${club.name} — ${club.university}. All rights reserved.`
