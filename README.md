# aws-sbg-website

Website for the AWS Student Builder Group at the University of Melbourne.
Built with Next.js and Tailwind CSS.

## Updating the content

**All text, links, numbers, events and team members are in the
[`content/`](content/README.md) folder.** Start with `content/README.md`:
it lists which file holds what. You shouldn't need to edit any page code
to keep the site up to date.

## Running it locally

```bash
npm install      # first time only
npm run dev      # then open http://localhost:3000
```

To test on your phone on the same Wi-Fi, run `npm run dev -- -H 0.0.0.0`,
add `DEV_ORIGIN=<your computer's IP>` to a `.env.local` file, and open
`http://<your computer's IP>:3000` on the phone.

## Project layout

| Folder | What's in it |
|---|---|
| `content/` | Everything you edit: text, links, numbers, events, people |
| `public/` | Images, videos, logo, AWS icons |
| `app/` | One folder per page (`page.tsx`). Layout only, no content |
| `components/` | Reusable building blocks (navbar, cards, carousels) |
| `types/` | Descriptions of the data shapes, used to catch typos |
| `lib/` | Small helper functions |
| `app/globals.css` | Colours (the `:root` block at the top) and shared styles |
