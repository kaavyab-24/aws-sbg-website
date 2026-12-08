# Editing the website

Almost everything you'd want to change lives in this `content/` folder.
You don't need to touch any page or component code to update text, links,
numbers, events or people.

## Where to find things

| I want to change… | Edit this file |
|---|---|
| Club name, email, address, logo | `club.ts` |
| Social links (Instagram, YouTube, Linktree, Discord) or the "Join" link | `club.ts` → `links` |
| Member / event / certification counts ("50+ members") | `club.ts` → `stats` |
| Footer small print, search keywords | `club.ts` |
| Navbar menu, footer links | `navigation.ts` |
| Any text on the home page | `home.ts` |
| Home page video clips or scrolling AWS icons | `home.ts` |
| Any text on the events page or event recap pages | `events.ts` |
| Add, edit or remove an event | `event-list.ts` |
| Any text on the team page | `team.ts` |
| Add, edit or remove a person, or change departments | `team-members.json` |
| Text and cards on the Connect page | `connect.ts` |

**Colours** are the one exception: they're at the top of `app/globals.css`,
in the `:root { … }` block. Change `--color-accent-primary` to change the
main brand colour across the whole site.

**Images and videos** go in the `public/` folder (team photos in
`public/team-pics/`, event photos and posters in `public/events/`, home page
clips in `public/home-reel/`). Refer to them starting with `/`, for example
`/team-pics/Agam.jpeg`.

## Rules of thumb

- **Only change the text inside the quotes.** Leave the names before the
  colon (`heading:`, `label:`) and the punctuation around them alone.
- **Apostrophes:** if your text contains `'`, wrap it in double quotes
  instead: `"We're hiring"`. Or use the same type of quotes the line
  already uses and put a backslash before the apostrophe: `'We\'re hiring'`.
- **Highlighting:** in fields that say so, wrap a word in `*asterisks*` to
  show it in the accent colour, e.g. `'From first *certification*'`.
- **Numbers** in `club.ts` → `stats` are used in several places at once
  (stats strips and sentences), so change them there and nowhere else.
- **Events hide themselves** the day after their date. When an event is
  over, move it from `upcomingEvents` to `pastEvents` in `event-list.ts`
  and add a recap and photos.
- **Team order matters:** the first two people in `executiveCommittee`
  get the big cards (President, Vice President).
- A person listed on the executive committee is not shown again in their
  department.

## Checking your change

Run `npm run dev` and open http://localhost:3000. If you made a typo
(a missing quote or comma), the page shows an error that names the file and
line. Fix it and the page reloads by itself.
