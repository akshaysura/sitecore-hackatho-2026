# Library Documentation Sources

A per-project list of libraries and where to fetch their current
documentation. This file is project-specific. List ONLY the libraries this
project actually uses. "Use it if relevant, ignore it if not" is handled by
this list being accurate, not by any conditional logic.

See the rule in CLAUDE.md, "Library documentation," for how Claude uses this.

## How to maintain this file

- Add a row only after confirming the URL returns a real, useful page. Not
  every library is indexed, and quality varies. Check before trusting it.
- Remove a row when the project stops using that library.
- The llms.txt URLs are live documentation. They are fetched on demand. Do not
  commit the documentation content itself into the repo.

## Sources

| Library | Version notes                     | Docs URL                                        |
|---------|-----------------------------------|-------------------------------------------------|
| React   | match the version in package.json | https://context7.com/reactjs/react.dev/llms.txt |
| Next.js | match the version in package.json | https://context7.com/vercel/next.js/llms.txt    |

If the fetched docs describe a version different from what package.json says,
flag the mismatch and use the package.json version as the source of truth for
this project. Do not paper over a version gap silently.

## Removed from the base list

Tailwind CSS, Supabase, shadcn-ui, and shadcn-blocks were in the base file and
are not used here. This project styles with the Sitecore Hackathon design
system's token CSS and its prebuilt components. Adding a second styling system
is forbidden. See CLAUDE.md.

## Candidates not yet added

Two libraries in this project have no row because their docs URLs have not
been verified:

- oxlint, whose config the design system ships for adherence checking.
- JotForm, whose embed carries registration on the active year's page.

Before adding either, confirm the URL returns a real and useful page. Do not
add a row on the assumption that one exists.
