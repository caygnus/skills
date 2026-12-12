# Caygnus, the parent brand

Source of truth: the Caygnus site, `caygnus/apps/portfolio` (`src/styles/tokens.css`, `tokens.generated.css` from `@caygnus/gl`, `src/content/brand/caygnus.yaml`, `src/lib/star-mark.ts`). Read those for current values; this file records what they mean and how products relate.

## Who Caygnus is

An independent product studio in Bengaluru, India, founded in 2022 in Nashik. It builds and runs its own consumer apps (Trinetra, Urban Hood, Snipple) and designs and builds products for founders. Legal name: Caygnus Tech Pvt. Ltd.

## The look

- **Idea:** a night sky framing Albireo, a gold and blue double star.
- **Colour:** night `#07080d`, star `#f5f7ff`, haze `#9aa1b4`, line `#dcdfe7`, gold `#e8a33d`, blue `#4c6bff`; light pages on paper `#f3f4f7` with ink `#0b0c12`. Gold and blue fail AA as text on light grounds, so text uses gold-ink `#8d5b11` and blue-ink `#3b4cff`.
- **Type:** Funnel Display (headlines), Funnel Sans (text), Geist Mono (labels, code). All free.
- **Mark:** a four-point star (`M11 0 L13 9 L22 11 L13 13 L11 22 L9 13 L0 11 L9 9 Z`, 22×22).
- **Motion:** 180ms hover, 450ms reveal, ease `cubic-bezier(0.16, 1, 0.3, 1)`.

## How products relate: endorsed, not branded

Each product is its own consumer brand, endorsed "by Caygnus" in small places:

| Place | Caygnus appears as |
|---|---|
| Google Play / App Store developer name | Caygnus |
| Product website footer | "<Product> is made by Caygnus", linking caygnus.com |
| App About screen, legal pages | "Made by Caygnus in Bengaluru", Caygnus Tech Pvt. Ltd. |
| caygnus.com product listing | Caygnus's own design, with the product's `tone` (`gold` or `blue`) |
| App icon, store art, social avatars | Never |

Why: Caygnus speaks to founders hiring a studio, while products speak to the public; the four-point star reads as an AI sparkle on a consumer app icon; and a product may need to stand alone later. A product can carry a quiet family tie (Snipple's accent is a cousin of the Caygnus blue) without borrowing the star or the sky.

Product homes follow `<product>.caygnus.com`, Android IDs `com.caygnus.<product>`, repos `github.com/caygnus/<product>`.
