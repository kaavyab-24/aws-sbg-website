// ─────────────────────────────────────────────────────────────────────────────
// TEAM PAGE  (app/team/page.tsx)
// The text on the team page. The people themselves are in content/team-members.json.
// ─────────────────────────────────────────────────────────────────────────────

import { club } from './club'

// ── 1. Hero ──────────────────────────────────────────────────────────────────
export const hero = {
  label: `${club.name} / ${club.university}`,
  heading: 'The people',
  headingFaded: 'behind the possibilities.', // shown in grey after the heading
  intro: "Meet the students shaping Melbourne's AWS learning community.",
}

// ── 2. Executive committee ───────────────────────────────────────────────────
// The first TWO people in "executiveCommittee" (team-members.json) get the big
// cards (President and Vice President); everyone after them gets a smaller card.
export const executiveSection = {
  label: 'Leadership', // small orange line above the heading
  heading: 'Executive committee',
  description: "Guiding the club's direction and creating opportunities for the wider community.",
}

// ── 3. Departments ───────────────────────────────────────────────────────────
// Department names and descriptions are in team-members.json ("subcommittees").
export const departmentsSection = {
  label: 'The teams', // small orange line above the heading
  heading: 'Departments',
  /** Shown when a department has no members yet. */
  emptyDepartment: 'Members will be announced soon.',
}

// ── 4. "Join" banner at the bottom ───────────────────────────────────────────
export const joinBanner = {
  label: 'Get involved', // small orange line above the heading
  heading: 'Your ideas belong here.',
  text: `Bring your curiosity, develop your skills and help shape the future of the ${club.name}.`,
  benefits: [
    'Open to all UniMelb students',
    'No prior experience required',
    'Committee training provided',
    'Direct industry exposure',
  ],
  button: 'Join the club', // links to club.links.join
}
