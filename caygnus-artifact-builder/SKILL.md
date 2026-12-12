---
name: caygnus-artifact-builder
description:
  Build Claude artifacts in Caygnus's house style. Use when asked for an
  artifact, a plan or design page, an explainer, a walkthrough, or to make an
  artifact "better", for Caygnus or any of its products.
---

# Caygnus artifact builder

The goal is a page a founder or teammate reads in one pass and trusts: what we
decided, why, how it works, and what is built, tested and still open. Whenever
someone asks what you did and why, you should be able to share this page.

## Two docs before any build

- **Design doc:** a Claude canvas (Design type) of real-looking product
  screens, light theme, realistic data. Frames named by state or option:
  "Before: …", "A. …", "B. …", "Empty", "Shared with you, view only",
  "Phone: …", and one "PLAY ME: …" entry whose clicks move between frames.
  Almost no prose. Draw each product in its own brand (its `docs/brand/`),
  in the shell its sibling screens use; read the existing screens' code first.
- Notes that explain the design go in canvas sticky notes, never inside the
  drawn UI.
- **Implementation doc:** one page (this skill's main job) that links to the
  canvas and explains how it works, with decisions, PRs and tests.

## Page order

1. Status line in monospace caps: `PLAN · ANDROID CAPTURE · PROPOSED DEC 13
   2026 · NOTHING BUILT · 0 OF 5 PRS`. Later: `22 PRS MERGED, 3 IN REVIEW ·
   TESTED NOV 10`.
2. Headline: the outcome as one plain sentence, a claim not a topic ("Saving a
   reel takes one tap, from any app").
3. One paragraph an outsider understands: what, for whom, what stays safe.
   Then "What breaks today" before any solution, so the rest earns its
   place: problem cards worst first, each with a severity pill, who feels it,
   one concrete moment, the code reference, and the PR that fixes it.
4. 3 or 4 key cards, each with a tiny label of state and who acts.
5. One named example carried through the whole page (a person or business,
   real-looking numbers), shown as a before and after mock of the product.
6. The flow: actors in fixed colours with a legend (the cast), then a stepper
   with Back, Next and Play that lights one step at a time, and under it a
   short title, two lines, and a "what gets called" code box.
7. Options as cards: "Chosen · decided <date>" vs "Fallback", each with its
   evidence (numbers, limits, cost).
8. Who can do what: a table of actions by actor.
9. Under the hood: calls with state pills (New, Extended, Kept, Alias), data
   changes, a real code block.
10. Pull requests: numbered cards with a pill (Merged, In review, Pending), what
    people get, and `merged Nov 9 · #4137` once merged.
11. Decisions: a dated "Settled" list; later changes inline as "Changed
    <date>:"; open questions with the default in brackets.
12. Tests: a table with Done, Partly, Failing or Not run and where it ran; end
    with one line naming what is untested.
13. Risks as cards: level pill, what, fix.

Tell it as a story in numbered chapters, with one bridge line between
chapters: 1 How we got here (a dated timeline of the PRs that shaped it,
ending in the thing nobody did), 2 What that costs today, 3 The fix, 4 Safety,
5 How we get there. Number the chapter links in the top nav.

A teaching page (explainer, onboarding) uses tabs per chapter and the stepper
instead, and ends with a cheat sheet table.

## Look

Caygnus's own tokens, from the Caygnus site (`apps/portfolio/src/styles`):

- Light pages: white cards on paper `#f3f4f7`, ink `#0b0c12`, muted `#5a6074`,
  lines `#dcdfe7`, 14px card radius. Code blocks on night `#07080d`.
- **Funnel Display** for headlines (weight 700, tracking -.015em,
  `text-wrap: balance`), **Funnel Sans** for text (16px/1.6, antialiased),
  **Geist Mono** for eyebrows, labels, pills, diagram labels and code. All
  three are free Google Fonts.
- One accent: Caygnus blue, as text-safe `#3b4cff` on light (the brand
  `#4c6bff` fails AA as text). Gold appears as `#8d5b11` for warnings and
  pending. Plus one fixed colour per actor. Status pills: blue new or done,
  grey extended, kept or not run, gold pending or partly, red alias or failing.
- Diagrams are hand-built HTML or SVG boxes and arrows, swimlanes or sequence
  lanes, numbered. No stock icons, gradients or imagery, and never the Caygnus
  star mark as decoration.
- A sticky row of section links at the top of a long page.

A product's own page (a brand book, a landing mock) uses that product's brand
instead; this look is for Caygnus's plans and explainers.

## Voice

- Short declarative sentences, plain words, mostly "you". Two to four
  sentences a paragraph at most.
- Every line says who does what, with named actors ("Snipple saves it; Asha
  keeps scrolling").
- Exact numbers, never adjectives: "under a second", "1 tap", "up to 20 items a
  call".
- Plain name first, code name after in a chip: "the share target
  (`ShareActivity`)".
- Never "should work": write "Tested on device", "Partly", "Not run",
  "still untested".
- Sample data is marked once ("Sample data").

## Build and ship

1. Read the code and sources first; every number on the page has a source.
   Call the artifacts `guide` (pages, design) before the first publish.
2. Start from [example.html](example.html), a sample Snipple plan: keep its
   CSS, nav, cast and stepper; swap the content. Data in arrays rendered with
   `map().join("")`; escape anything loaded.
3. Write to `.scratch/<topic>/<name>.html` in the repo, open it in the
   browser pane, check no sideways scroll at 400px and that the stepper
   steps, then `publish_files`. Republish to the same slug on every change.
4. Look at every screen or section, not just the first: canvas frames open
   with `<url>#artboard-<Name>`; zoom each and fix clipped text, overlap and
   empty space. Then rate it as a user, a PM, a designer and the founder; fix
   until each is above 9.
5. For a product feature, check what competitors ship and what their
   customers praise or hate (a research subagent writing to
   `.scratch/<topic>/competitors.md`), and cite it in a sticky note or the
   Options section.
6. Before calling it done, have a separate agent fact-check every claim about
   today against the code and sources, including other paths that may already
   do the thing, and write `.scratch/<topic>/claims-ledger.md`: claim, true /
   partly / false / unverified, file:line or URL, corrected wording. Apply
   every correction, and add a "How every claim was checked" note with the
   counts and what stays unverified. A gap that works another way is shown as
   "partly", with how.
7. Reply with the link, what changed in one line, and what is unverified.
