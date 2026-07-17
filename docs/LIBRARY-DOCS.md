# Library Documentation Sources

A per-project list of libraries and where to fetch their current
documentation. This file is project-specific. List ONLY the libraries this
project actually uses. A project with no Next.js has no Next.js row, and so
Claude never fetches it. "Use it if relevant, ignore it if not" is handled by
this list being accurate, not by any conditional logic.

See the rule in CLAUDE.md, "Library documentation," for how Claude uses this.

## How to maintain this file

- Add a row only after confirming the URL returns a real, useful page. Not
  every library is indexed, and quality varies. Check before trusting it.
- Remove a row when the project stops using that library.
- The llms.txt URLs are live documentation. They are fetched on demand. Do not
  commit the documentation content itself into the repo.

## Sources

The four entries below were verified to resolve and return useful documentation
at the time this base was prepared. They are common to most front-end projects
in this stack. Remove any row a project does not actually use.

| Library      | Version notes                     | Docs URL                                                    |
|--------------|-----------------------------------|-------------------------------------------------------------|
| React        | match the version in package.json | https://context7.com/reactjs/react.dev/llms.txt             |
| Next.js      | match the version in package.json | https://context7.com/vercel/next.js/llms.txt                |
| Tailwind CSS | match the version in package.json | https://context7.com/tailwindlabs/tailwindcss.com/llms.txt  |
| Supabase     | match the version in package.json | https://context7.com/supabase/supabase/llms.txt             |
| Shadcn-UI    | match the version in package.json | https://context7.com/shadcn-ui/ui/llms.txt                  |
| Shadcn-Blocks| match the version in package.json | https://context7.com/shadcnblocks/shadcn-ui-blocks/llms.txt |

If the fetched docs describe a version different from what package.json says,
flag the mismatch and use the package.json version as the source of truth for
this project. Do not paper over a version gap silently.

<!--
Add other libraries the project uses here. For each one:
1. Search context7.com and confirm the page exists and is accurate.
2. Copy the llms.txt URL.
3. Add a row.
If no good context7.com page exists for a library, do not add a row. Claude
will fall back to its own knowledge for it and say so when relevant.
-->
