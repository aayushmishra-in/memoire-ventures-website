# Memoire Ventures website

## Routine site edits

- Handle requested copy edits, replacements with supplied or approved images, and small visual adjustments to an existing page. Ask for the page, replacement text, or asset if the request leaves those unclear.
- Look in `src/pages/` for page content, `src/data.ts` for shared copy, `src/styles.css` for styling, and `public/images/` for images. Prefer the smallest change that achieves the requested result.
- Preserve existing links, keyboard access, and mobile layouts. Use verified information supplied for the change. Ask for confirmation before adding company claims, metrics, client names, or certifications.

## Changes reserved for the site owner

- Refer changes to navigation or routing, contact details or inquiry behavior, legal pages, analytics, and external services to the site owner.
- Refer changes to dependencies, lockfiles, build configuration, GitHub workflows or permissions, Codex instructions, and hosting configuration to the site owner. This includes edits to this file and any nested instruction files.
- Use only development or test data. Keep credentials and production data out of prompts, previews, commits, and pull requests. If a request needs access to production or a change outside routine site edits, explain what needs the owner's attention and pause that part.

## Preview and handoff

1. Work on a feature branch based on the site's designated review branch. When the base is unclear, confirm it before opening the pull request.
2. Install dependencies with `npm ci` when needed. Start the local preview with `npm run dev -- --host 127.0.0.1`. In Codex Cloud, use `npm run dev -- --port 5173 --strictPort` and show the changed page through the task's private HTTP preview when available.
3. Check the affected page at desktop and mobile widths when a browser is available. Run `npm run lint` and `npm run build` before handoff. Report any failed or unavailable checks in plain language.
4. When asked to submit the change, open a draft pull request. Include what changed, which pages to check, and the results of the preview and build checks. Use a screenshot if a private task preview is inaccessible to the reviewer.
5. Stop at the pull request. Protected branch updates, pull request merges, and Vercel deployments are handled by the site owner.
