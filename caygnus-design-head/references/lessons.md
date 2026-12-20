# Lessons from past brand runs

## Snipple (Dec 2026)

Saves reels, TikToks, videos and posts and finds them by whatever you remember. Brand files: the Snipple repo, `docs/brand/`. Research: [snipple-market-research.md](snipple-market-research.md).

What went wrong:

- **Visuals before positioning.** Logos, palette and icon were drawn from a feature promise ("find it by describing it"); the person called it weak and every visual was redone. Hence the ladder.
- **A loud theme.** Full-bleed ultramarine and lime. The person wanted Apple, Airbnb, Uber restraint: white and black, big type, one accent with one job.
- **Everything at once.** Strategy, voice, logo, colour, type and icon in one turn. The person wanted one layer, shown, then decided.
- **Our word, not users'.** Users say "saved", "find", "remember"; nobody says "describe" or "bookmark".

What worked: territories drawn as first screens side by side (picked "Saving is easy. Finding is Snipple."); parallel research subagents with [V]/[U], which found the real leader that desk research missed; one Python script for every SVG, rendered and looked at; a distinctness sweep that caught a parked domain and a slang reading. Keep the differentiating half of a tagline; keep platform names and "download" out of store titles.

## An Android app, screen by screen (Dec 2026)

An unreleased Caygnus app, designed board by board on one shared canvas, then audited into a system.

- **Drift hides until you measure.** By the end, 84 boards held 7 title styles for 4 jobs, 19 off-token greys, 11 shadow recipes, 31 radii and 24 texts under the minimum. Measuring computed styles found them; eyeballing had not. Audit before writing the system, and give every finding a suggested fix so the person can approve the clean-up in one go.
- **Test translucent bars over the busiest content.** Glass at 38% white lost the status line over dark bubbles; 60% held.
- **Check white on every avatar or chip tone**, not just text on the ground: one locked grey failed AA under white initials.
- **Rename once, then sweep.** A core screen was renamed late; the old word lived on in docs, prompts and a test until a sweep.
- **A copy change reaches code.** A locked greeting changed a prompt, its fallback and an e2e test, not just the voice doc.
- **Machine-readable system.** The person wanted the system shaped like shadcn/ui so any agent can pull it, and grouped into a few section pages, not one per component. See [design-system.md](design-system.md).
- **One accent, one job holds under pressure.** Search highlights and notices went neutral so the accent kept its one meaning.
