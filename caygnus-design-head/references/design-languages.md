# Design languages: what the best systems bet on

A study of eight design languages, from their own guidelines and live production CSS, compiled 13 Dec 2026 for the Snipple brand. Use it in step 4 of the design-head workflow: pick the bets a product should borrow, and name the system each one comes from.

Marks: [V] checked against a linked primary source; [V-live] or "live CSS" read from the company's production stylesheet on 13 Dec 2026 (real, unpublished, can change); [U] unverified or inferred. Principles are paraphrased; links go to the original wording.

## At a glance

| System | Colour | Type | Shape | Depth | Motion | Signature bet |
|---|---|---|---|---|---|---|
| Apple HIG + Liquid Glass | Near-monochrome; tint only the primary action; glass takes colour from content | SF Pro; Body 17/22pt; bolder, left-aligned (2025) | Fixed, capsule, concentric (inner = outer − padding) | Glass controls over full-bleed content; never in the content layer | Gesture-driven, interruptible | Chrome as glass; content is the interface |
| Material 3 + Expressive | Dynamic colour from wallpaper, 26+ roles, 3 contrast levels | Roboto; brand face for large text; 15 + 15 emphasized styles | 0/4/8/12/16/20/28/32/48dp/full; 35 morphing shapes | Tonal surfaces, 6 levels | Springs: expressive vs standard; effects never overshoot | Personal, emotional, research-backed |
| Airbnb | One loud accent `#FF385C` on white and `#222` | Custom Cereal (variable) | 4–32px; search is a 66px full pill | Flat; 2025 inset highlights | Named springs ~294/584/746ms; made Lottie | Custom type, photo-first, dimensional icons |
| Uber Base | Black and white plus blue `#276EF1` | Custom Uber Move + Move Mono; 14 × 1.125 scale on a 4 grid | 12 default; radius grows with size | Soft grey shadows; translucent fill + white border, no blur | Quintic, 400–500ms | Monochrome utility; map plus sheet |
| Spotify | Dark `#121212`, one green, art-derived colour | Bespoke Spotify Mix | 2–8px, circles for people | Grey layers, few shadows | 150–300ms | Content as colour, plus Wrapped |
| Duolingo | Bright, ~40 named swatches, green core | Bespoke Feather Bold + DIN Next Rounded | 3 rounded primitives | Flat, pill shadows | Rive characters | Mascot with a personality |
| Linear | Near-mono, LCH-generated, indigo accent | Inter / Inter Display | 4–32px | Surface steps; glass on mobile | 100/250ms | Speed and density |
| Stripe | White/slate plus violet ramp, gradients | Licensed Söhne, light 300 headlines | 2–6px UI, 16–32px cards | Layered cool soft shadows | Custom curves, <500ms | Craft as proof of trust |

## Access notes

- airbnb.design timed out; Airbnb posts were read on Airbnb's own Medium publication.
- base.uber.com's Color, Typography 2.0, Icons and Base 2.0 pages need Uber sign-in; those values come from Base Web, Uber's open-source theme. Uber's 2018 rebrand page returns 404; rebrand facts come from MCKL (the foundry) and press.
- design.duolingo.com redirects to Duolingo's blog; guideline content comes from the Wayback snapshot of 23 Jan 2025. spotify.design articles were read from Wayback snapshots.
- Live CSS values (Airbnb, Spotify, Stripe, Linear) were read on 13 Dec 2026 and can change without notice.

## 1. Apple Human Interface Guidelines + Liquid Glass (June 2025)

| Dimension | Findings |
|---|---|
| Principles | WWDC25 framed the new design as three principles: "establishing hierarchy… creating harmony… maintaining consistency" [V](https://developer.apple.com/videos/play/wwdc2025/102/). Hierarchy should come "through layout and grouping", not decoration [V](https://developer.apple.com/videos/play/wwdc2025/356/). iOS best practice: limit onscreen controls and make secondary actions "discoverable with minimal interaction" [V](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios). |
| Colour | Little colour. Glass "has no inherent color", it takes colour from the content behind it. Tint "sparingly", only for "status indicators or primary actions". Colour goes on the button *background*, not the label. Colourful content → "prefer a monochromatic appearance for toolbars and tab bars". Every custom colour needs light, dark and increased-contrast variants. Background hierarchy is primary/secondary/tertiary. [V](https://developer.apple.com/design/human-interface-guidelines/color) |
| Typography | SF Pro (system), New York (serif), SF Mono, plus Rounded variants. iOS Dynamic Type at Large: Large Title 34/41, Title1 28/34, Title2 22/28, Title3 20/25, Headline 17/22 semibold, Body 17/22, Callout 16/21, Subhead 15/20, Footnote 13/18, Caption1 12/16, Caption2 11/13 (pt size/leading). Minimum 11 pt. "Avoid light font weights." [V](https://developer.apple.com/design/human-interface-guidelines/typography). 2025 change: type is "bolder and left-aligned" [V](https://developer.apple.com/videos/play/wwdc2025/356/). |
| Shape | Three shape types: **fixed** (constant radius), **capsule** (radius = half the height), **concentric** (parent radius minus padding). Controls now line up concentrically with the hardware's rounded corners. [V](https://developer.apple.com/videos/play/wwdc2025/356/) [V](https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/) |
| Space/layout | Hit target 44×44 pt by default, 28×28 minimum. About 12 pt of padding around bezelled elements, about 24 pt around unbezelled ones. Put controls in the bottom and middle of the screen, where thumbs reach. [V](https://developer.apple.com/design/human-interface-guidelines/accessibility) |
| Depth | Two layers. **Liquid Glass** is a "functional layer for controls and navigation" floating above content, and "Don't use Liquid Glass in the content layer". Two variants: Regular (blurs content and adjusts its luminosity for legibility) and Clear (only "over visually rich backgrounds", plus a 35% dark dim when the content is bright). Standard materials come in ultra-thin, thin, regular and thick. Scroll-edge blur effects replace hard dividers. [V](https://developer.apple.com/design/human-interface-guidelines/materials) |
| Motion | "Add motion purposefully". Make it brief and precise. Motion follows gestures, can be cancelled, and is optional. No published durations. Reduce Motion means: tighter springs, cross-fades instead of slides, no animated blurs. Glass also "morphs" and tab bars shrink while you scroll. [V](https://developer.apple.com/design/human-interface-guidelines/motion) |
| Iconography | SF Symbols: "thousands" of symbols in 9 weights that match SF text weights and 3 scales (S/M/L, set from cap height). Four rendering modes: mono, hierarchical, palette, multicolor. Using them in logos or app icons is prohibited. [V](https://developer.apple.com/design/human-interface-guidelines/sf-symbols) |
| Imagery/content | Content runs full-bleed under the bars. A "background extension effect" mirrors and blurs the image beneath the sidebar. [V](https://developer.apple.com/design/human-interface-guidelines/layout) |
| Signature components | Floating glass tab bar. iOS 26 adds "a dedicated Search tab at the bottom" [V](https://developer.apple.com/videos/play/wwdc2025/356/). Also sheets, and the glass toolbar with a tinted primary action kept apart from the rest. |
| Voice | Pick a voice, then vary the tone. Button labels are verbs: "Send" rather than "Let's do it!". No "oops". Avoid "we". Empty states give a next step. [V](https://developer.apple.com/design/human-interface-guidelines/writing) |
| Accessibility | Text must scale to at least 200%. Contrast 4.5:1 up to 17 pt, 3:1 for bold or ≥18 pt, checked in both light and dark. Never use colour alone to carry meaning. Respect Reduce Transparency and Increase Contrast. [V](https://developer.apple.com/design/human-interface-guidelines/accessibility) |

**The bet**
1. **Chrome made of glass over full-bleed content.** Controls physically float, so the content is the interface. *Trade-off:* legibility depends on whatever sits underneath, which is why there are so many escape hatches (dimming, Regular vs Clear, Reduce Transparency). It also costs GPU and battery.
2. **Concentric geometry.** Every radius derives from the device corner. *Trade-off:* it only fully works when you own the hardware.
3. **One type family and one symbol set, locked together** (9 weights to 9 weights). *Trade-off:* every app looks like "an Apple app", and brand expression is pushed into tint and content.

**Borrow / don't copy.** Borrow: separating content from controls, the concentric radius rule, the "tint only the primary action" rule, the search tab in the thumb zone, and the writing rules. Don't copy: SF Pro, SF Symbols and New York (licensed only for Apple platforms; symbols are banned in logos). Don't recreate Liquid Glass's refraction look on Android. It reads as an iOS port, and Android blur is costly. [U on performance]

## 2. Google Material Design 3 + M3 Expressive (May 2025)

| Dimension | Findings |
|---|---|
| Principles | M3 Expressive is "not a new version… this isn't 'M4'". It is the "most researched update… since its launch in 2014": 46 studies and 18,000+ participants. People spotted key elements "up to four times faster" [V](https://m3.material.io/blog/building-with-m3-expressive). Caveats from the same research: removing text labels and breaking list conventions *hurt* usability [V](https://design.google/library/expressive-material-design-google-research). Seven tactics: varied shape, rich colour, emphasized type, containment, fluid motion, flexible components, and "one or two hero moments" [V](https://m3.material.io/blog/building-with-m3-expressive). |
| Colour | Colour-forward. Dynamic colour (from the wallpaper or from content) generates 26+ roles: primary, secondary, tertiary, a range of surface containers, error, and fixed accents. Dark theme is automatic. Since May 2025 there are 3 user-selectable contrast levels. Surfaces are tone-based and not tied to elevation. [V](https://m3.material.io/styles/color/system/overview) |
| Typography | Roboto by default, with a "brand" typeface for Display/Headline and a "plain" one for Body/Label. 15 baseline styles plus 15 **emphasized** styles (heavier, added in Expressive) [V](https://m3.material.io/styles/typography/type-scale-tokens). Scale in sp (size/line): Display 57/64, 45/52, 36/44; Headline 32/40, 28/36, 24/32; Title 22/28, 16/24 (Medium), 14/20 (Medium); Body 16/24, 14/20, 12/16; Label 14/20, 12/16, 11/16 (Medium) [V](https://raw.githubusercontent.com/androidx/androidx/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/TypeScaleTokens.kt). Line height adapts to the script (Hindi and Tamil are about 7% taller). |
| Shape | 10-step radius scale: 0, 4, 8, 12, 16, 20, 28, 32, 48dp, full. Buttons default to full. Nested radii follow "Outer radius − padding = inner radius". A library of 35 decorative shapes with built-in shape morphing. "Avoid unconventional shapes" on text-heavy containers. Warning: "Be careful not to apply large or full corners to information-dense components". [V](https://m3.material.io/styles/shape/corner-radius-scale) [V](https://m3.material.io/blog/building-with-m3-expressive) |
| Space/layout | Breakpoints: compact <600dp, medium 600–839, expanded 840–1199, large 1200–1599, extra-large 1600+ [V](https://m3.material.io/foundations/layout/breakpoints/overview). Spacing is described qualitatively: "denser… serious", "spacious… calm" [V](https://m3.material.io/foundations/layout/grids-spacing/spacing). 4dp grid and 16dp compact margins [U]. |
| Depth | Six levels: 0, 1, 3, 6, 8, 12dp. Resting surfaces sit at 0–3. Levels 4–5 are for hover and drag only. Tonal difference is the default separator, and shadows are optional ("less is more"). Search bar, FAB and dialogs rest at level 3 (6dp). [V](https://m3.material.io/styles/elevation/tokens) [V](https://m3.material.io/styles/elevation/applying-elevation) |
| Motion | A spring-physics system replaces easing plus duration. Two schemes: **expressive** (overshoots, the default) and **standard** (minimal bounce, "for utilitarian products"). Tokens come in spatial and effects types (effects never overshoot), each at fast/default/slow speed. Web equivalents: expressive spatial 350/500/650 ms with cubic-bezier(0.42,1.67,0.21,0.90) for fast; effects 150/200/300 ms. [V](https://m3.material.io/styles/motion/overview) [V](https://m3.material.io/styles/motion/overview/specs) |
| Iconography | 24dp grid with a 20dp live area and 2dp padding. Optical sizes 20, 24, 40 and 48dp. Keylines: an 18dp square and a 20dp circle. "graphic and bold", "Don't be overly literal". Material Symbols has 2,000+ icons under Apache 2.0. [V](https://m3.material.io/styles/icons/designing-icons) |
| Imagery/content | Uses the shape library for image crops and avatars. Carousels group content implicitly through spacing. [V](https://m3.material.io/foundations/layout/grids-spacing/spacing) |
| Signature components | Expressive added 14 new or updated components: button groups, split button, FAB menu, floating toolbars, a morphing loading indicator, plus updated app bars and nav. Search bar and search view. [V](https://m3.material.io/blog/building-with-m3-expressive) |
| Voice | M3 gives little voice guidance. Google's writing guide is separate [U]. |
| Accessibility | Touch targets at least 48×48dp (about 9mm) [V](https://m3.material.io/foundations/designing/structure). Three contrast levels. Colour roles are built with accessible contrast pairs. |

**The bet**
1. **Personal colour (dynamic colour).** The UI takes on the user's wallpaper. *Trade-off:* the brand colour weakens or disappears, and apps can look alike.
2. **Emotion as a usability tool (Expressive).** Bigger, rounder, bouncier, with research behind it. *Trade-off:* it can look loud or childish. Google itself says some people prefer calm, and that expressive pattern-breaking hurt usability.
3. **Open, tokenised and free.** Every value is a token with a shipping implementation in Compose. *Trade-off:* defaults are so easy that apps end up looking like "default Material".

**Borrow / don't copy.** Borrow (all free to use): the spring tokens split into spatial vs effects, the radius scale and nesting formula, emphasized type for selected or unread states, the 48dp target, the 3 contrast levels, the hero-moment rule, and Material Symbols (Apache 2.0). Don't copy the raw baseline purple scheme, or full Expressive everywhere. A search tool should feel calm: use **standard** motion as the base and expressive only for hero moments.

## 3. Airbnb (DLS 2016, Cereal 2018, 2025 "dimensional" redesign)

| Dimension | Findings |
|---|---|
| Principles | DLS (Karri Saarinen, Aug 2016): **Unified**, "no isolated features or outliers". **Universal**, "welcoming and accessible". **Iconic**, "speak boldly and clearly". **Conversational**, "motion breathes life into our products". Components are "elements of a living organism", not atoms. [V](https://medium.com/airbnb-design/building-a-visual-language-behind-the-scenes-of-our-airbnb-design-system-224748775e4e) |
| Colour | One loud accent (Rausch) on a near-white and near-black base. Live tokens: `--palette-rausch:#FF385C`, product-rausch `#E00B41`, a pink-to-magenta gradient `#E61E4D→#E31C5F→#D70466`, inverse/text `#222222`, Luxe `#222222`, Plus `#92174D` [V-live](https://www.airbnb.com/). Dark mode exists in the apps [U]. |
| Typography | **Airbnb Cereal**, custom, by Dalton Maag, launched 15 May 2018 after 18 months. The keywords were "human, friendly, welcoming, and creative professionalism". It belongs to the neo-grotesk lineage. The "a" and "b" echo the Bélo logo's single stroke. It has a large x-height, open apertures, and a hinted Book weight for UI [V](https://medium.com/airbnb-design/working-type-81294544608b). Web now serves "Airbnb Cereal VF" (variable) [V-live]. Six weights (Light to Black) [U, press]. |
| Shape | Live radius tokens 4, 8, 12, 16, 20, 24, 28, 32px. The search bar is a 66px-tall full pill (radius 100px) [V-live](https://www.airbnb.com/). |
| Space/layout | Photo-grid layout. Spacing tokens not checked [U]. |
| Depth | Mostly flat white, with one soft shadow `0 6px 20px rgba(0,0,0,.2)`. The 2025 redesign adds "edge-effects" (inset highlight and shadow pairs with `plus-lighter` blend) and a pink "brand glow" shadow. This is a tactile, slightly glassy finish on brand elements [V-live](https://www.airbnb.com/). |
| Motion | Spring tokens rendered as CSS `linear()` curves: snappy ≈294ms, fast ≈452ms, standard ≈584ms, slow ≈746ms. Each has small, medium and large bounce variants (large bounce ≈829–1421ms) [V-live](https://www.airbnb.com/). Airbnb also created **Lottie**, which plays After Effects animations natively on Android, iOS and web [V](https://github.com/airbnb/lottie-android). |
| Iconography | 2025: "a dimensional and beautifully animated interface" [V](https://news.airbnb.com/en-uk/2025-summer-release-now-you-can-airbnb-more-than-an-airbnb). It uses 3D, hand-animated tab icons (a house whose door opens, a bell, a balloon), built in-house [U, press: Bloomberg, It's Nice That]. |
| Imagery/content | Photography is the product. Large, rounded-corner photos lead every listing card [U]. |
| Signature components | The search pill ("Where / When / Who" segments, which expand into a full search sheet), the listing card (photo carousel, wishlist heart, price), and the category bar [V-live for pill size; rest U]. |
| Voice | Warm and plain ("Belong anywhere" era) [U]. |
| Accessibility | "strives to conform with" WCAG 2.1 AA on web and apps [V](https://www.airbnb.com/accessibility). Cereal was chosen partly because the previous font was "hard to read" at small sizes [V](https://medium.com/airbnb-design/working-type-81294544608b). |

**The bet**
1. **A custom typeface as the brand.** *Trade-off:* the cost (18 months, a foundry partner), multi-script work, and file weight.
2. **Photo-first, one-accent UI.** The chrome stays white and grey so the photos sell. *Trade-off:* the UI can feel generic without the brand red and the photography.
3. **2025: skeuomorphism returns.** 3D animated icons and tactile edges ("dimensional"). *Trade-off:* high production cost per icon and an aesthetic that may date. It sets Airbnb apart from flat competitors.

**Borrow / don't copy.** Borrow: the DLS habit of building every screen from shared components, the search *pill* as the hero control, named spring tokens with bounce variants, and one or two animated "delight" icons (via Lottie, free). Don't copy: Cereal (proprietary), the Rausch pink/red and gradient (core brand equity), the Bélo, or 3D icons we can't afford to keep up.

## 4. Uber Base (base.uber.com, Uber Move, 2018 rebrand)

| Dimension | Findings |
|---|---|
| Principles | Base "brings all Uber experiences together under a single, unified framework" [V](https://base.uber.com/6d2425e9f/p/294ab4-base-design-system). The type principles are "Go big", "Less is more" and "Simple semantics" [V](https://base.uber.com/6d2425e9f/p/976582-typography-10). Product inclusion: "designing with not designing for" [V](https://base.uber.com/6d2425e9f/p/434f39-principles). |
| Colour | Black and white first. contentPrimary `#000000`, backgrounds `#FFFFFF`/`#F3F3F3`/`#E8E8E8`. One accent blue `#276EF1`. Semantic red `#DE1135`, green `#0E8345`, yellow `#F6BC2F`. Full dark set (bg `#161616`, text `#DEDEDE`) [V](https://baseweb.design/guides/theming/). The 2018 rebrand added "Safety Blue" [U, press]. Base Color 2.0 is SSO-only. |
| Typography | **Uber Move**, custom, by MCKL Type with Wolff Olins. It is inspired by Futura and Neuzeit Grotesk "through the lens of transportation" signage. Display is tight and geometric, Text is wider and slightly condensed, 4 weights [V](https://mckltype.com/custom/uber). Base adds **Move Mono** for money and numbers. The scale is modular: base 14 × 1.125 (major second). Line height is size × 1.45, rounded to 4 [V](https://base.uber.com/6d2425e9f/p/976582-typography-10). Web values: Paragraph 12–18, Label 12–18 (500), Heading 20–40 (700), Display 36+ (700) [V](https://baseweb.design/guides/theming/). |
| Shape | v1: 16 (sheets, dialogs), **12 (default: cards, banners)**, 8 (buttons, nested), 4 (tags) [V](https://base.uber.com/6d2425e9f/p/652959-corner-radius-10). v2: a 7-step primitive ramp (6, 8, 12, 16, 24, 32, full), "Corner radius scales directly with component size", concentric nesting, no custom values [V](https://base.uber.com/6d2425e9f/p/4420d2-corner-radius-20). |
| Space/layout | Everything in 4s (root 4, with a major-second scale). Phone margins 16. Nav bar 44 (iOS) or 48 (Android) [V](https://base.uber.com/6d2425e9f/p/598458-dimensions). Web sizing runs 2, 4, 6, 8 … 64, 96, 128, 192 [V](https://baseweb.design/guides/theming/). |
| Depth | Shadows are soft greys, e.g. `0 4px 16px hsla(0,0%,0%,.16)` [V](https://baseweb.design/guides/theming/). Elevation is "never purely visual and always functional" [V](https://base.uber.com/6d2425e9f/p/5483ad-elevation-20). **Base 2.0 Material** is translucent fills for floating buttons, nav and sheets over the map. "Don't add blur… not available across platforms". Every material surface gets a border, 100% white in light mode [V](https://base.uber.com/6d2425e9f/p/84bf33-material). |
| Motion | "smooth, direct, and efficient". Quintic easing: in-out `cubic-bezier(0.83,0,0.17,1)` at 500ms, out `(0.22,1,0.36,1)` at 500ms, in `(0.64,0,0.78,0)` at 400ms [V](https://base.uber.com/6d2425e9f/p/77fcaf-timing). Web timing tokens run 100–1000ms [V](https://baseweb.design/guides/theming/). Haptics have their own guideline page [V nav only]. |
| Iconography | Icons page is SSO-only. The rebrand introduced black icons drawn to match Move [U, press]. "Illicons" (illustrated icons) are a separate set [V nav only]. |
| Imagery/content | The map *is* the content. Sheets show "location details… with the map view as the main surface" [V](https://base.uber.com/6d2425e9f/p/033e0d-sheet). |
| Signature components | **Sheet**: two related surfaces at once, expand and collapse, a grabber, always titled (tested with blind and low-vision riders), dismiss X on the right [V](https://base.uber.com/6d2425e9f/p/033e0d-sheet). **Button dock**: up to 4 large rectangular buttons that stay visible while you scroll [V](https://base.uber.com/6d2425e9f/p/46ed03-button-dock). Also the sliding button, timed button and PIN code. |
| Voice | Four attributes in an "X, but never Y" form: optimistic but never unrealistic, confident but never arrogant, approachable but never overly familiar, direct but never harsh [V](https://base.uber.com/6d2425e9f/p/040a13-product-voice). Separate pages cover money, time, dates, emoji and the word list. |
| Accessibility | An "A11y first process", guides for text resizing, VoiceOver, TalkBack, alt text and annotations, and an inclusive-content guide (ability, race, gender, culture, class) [V](https://base.uber.com/6d2425e9f/p/47a65e-system-principles). |

**The bet**
1. **Monochrome as the brand.** Black, white and one functional blue. *Trade-off:* it can feel cold or corporate, and the warmth has to come from type, photography and copy.
2. **A custom transit-signage typeface plus a mono for numbers.** Legibility "in motion". *Trade-off:* the cost, and the result is utilitarian rather than charming.
3. **The map-and-sheet model.** One persistent context with a sheet over it. *Trade-off:* it only fits apps with one dominant canvas.

**Borrow / don't copy.** Borrow: the "X, but never Y" voice format, the 4-grid with a modular type scale, the radius-by-size ramp, translucency with a white hairline and no blur (Android-cheap), always-titled sheets, the button dock, and a mono or tabular face for numbers and durations. Don't copy: Uber Move (proprietary), the stark black-on-white look (it reads as "Uber"), or the wordmark.

---


## 5. Spotify (Encore, Spotify Mix, Wrapped)

**Principles.** Encore is a "family of systems". At its centre is Encore Foundation, which holds colour, type, motion, spacing, writing and accessibility guidance plus the tokens. Using Foundation is the minimum bar for every Spotify product [V](https://spotify.design/article/reimagining-design-systems-at-spotify). The team's mantra pairs unity in design with diversity in thought. The goal is a middle path between perfect consistency and full platform independence [V](https://www.designsystems.com/how-spotifys-design-system-goes-beyond-platforms/). In their own retrospective they conclude that non-semantic tokens offered limited value. When they tried to change Spotify Green for contrast, they could not tell where its thousands of uses were [V](https://spotify.design/article/can-i-get-an-encore-spotifys-design-system-three-years-on).

| Dimension | What they do |
|---|---|
| Colour | Dark by default since the 2013–14 "Paint it black" redesign [V](https://spotify.design/article/reimagining-design-systems-at-spotify). There is one brand accent, green #1ED760, the bright-accent token in live CSS [V live CSS]. Base is #121212 and elevated surfaces are #1F1F1F/#2A2A2A, so depth comes from lighter greys [V live CSS]. For playback views, the background colour is pulled from the artwork, with #191414 as the fallback [V](https://developer.spotify.com/documentation/design). Light themes exist in the token set (#FFF/#F5F5F5) [V live CSS]. |
| Accent role | Green marks the primary action: play and the main CTA. In 2021 they switched button text to black on green, which measured 10.9:1, instead of darkening the green for white text. That let them keep the pure brand green [V](https://spotify.design/article/better-in-black-rethinking-our-most-important-buttons). |
| Type | Circular arrived with the 2014–15 brand refresh [V](https://spotify.design/article/reimagining-design-systems-at-spotify). In May 2024 it was replaced by **Spotify Mix**, a proprietary variable sans co-developed with Dinamo [V](https://newsroom.spotify.com/2024-05-22/introducing-spotify-mix-our-new-and-exclusive-font/). Live CSS has separate UI and UITitle optical cuts plus a Mono [V live CSS]. Desktop sizes run 0.625rem to 6rem; the steps are 10, 12, 14, 16, 20, 24, 32, 48, 64 and 96px. Weights are mainly regular and bold [V live CSS]. Buttons moved from ALL CAPS to sentence case, which made them 20–30% narrower and helped localisation into 60+ languages [V](https://spotify.design/article/better-in-black-rethinking-our-most-important-buttons). |
| Shape | Corner radii are small: 2, 4, 6, 8 and 16px, with pills at 9999px. Artist images are circles [V live CSS]. Artwork corners are 4px on phones and 8px on large screens [V](https://developer.spotify.com/documentation/design). |
| Space | Spacing is 16px-based with tighter steps of 12, 8, 6, 4 and 2 and looser steps of 20/24, 24/32, 32/48, 40/64 and 48/96. Each looser step has a compact and a wide variant [V live CSS]. The layout is shelves (horizontal rows of artwork). Partner guidelines cap a content set at 20 items [V](https://developer.spotify.com/documentation/design). |
| Depth | Very few shadows. Elevation is shown with lighter grey layers, and pressed states have their own token [V live CSS]. |
| Motion | The main easing is cubic-bezier(.3,0,.4,1). There is also one overshoot curve, (.47,0,.23,1.38). Common durations are 150, 200 and 300ms [V live CSS]. Wrapped motion specs name an Encore easing curve for each element [V](https://spotify.design/article/how-we-brought-2020-wrapped-to-life-in-the-mobile-app). |
| Icons / illustration | Line and solid glyphs. Album art does most of the imagery work. There is little product illustration [U]. |
| Imagery | Content is the colour: artwork drives the backgrounds [V](https://developer.spotify.com/documentation/design). Artwork must not be cropped, overlaid or blurred [V](https://developer.spotify.com/documentation/design). |
| Signature moment | **Wrapped** is a yearly, story-format reveal of personal data with shareable cards. The 2023 edition engaged 227M MAU [V](https://newsroom.spotify.com/?p=32167). Product design converts the brand campaign into rules. Example: a gradient blur of 80% on large surfaces and 40% on small ones keeps colours vivid. Another: a kaleidoscope effect built from 4 image masks, using only artist-chosen photos, because text in images turns to mush [V](https://spotify.design/article/how-we-brought-2020-wrapped-to-life-in-the-mobile-app). |
| Voice | Short, human and sentence case. The buttons were rewritten to sound less shouty [V](https://spotify.design/article/better-in-black-rethinking-our-most-important-buttons). |
| Accessibility | Research with disabled users drove the button change [V](https://spotify.design/article/better-in-black-rethinking-our-most-important-buttons). Developer guidance asks for 4.5:1 for text and 3:1 for essential icons [V](https://developer.spotify.com/documentation/accessibility). |

**The bet.**
1. *Dark canvas, content as colour.* The UI recedes and artwork supplies the palette. Trade-off: the look is only as good as the content; a sparse library looks dead.
2. *One saturated accent, guarded hard.* Recognition is instant. Trade-off: contrast fights (UI green vs brand green) eventually force structural fixes like black-on-green.
3. *A bespoke type family (Circular, then Mix).* Trade-off: high cost, and a font rollout across scripts takes years (Mix launched for Latin and Vietnamese only).
4. *An annual data-story moment (Wrapped).* Trade-off: it needs a year of rich personal data and a big cross-team effort.

**Borrow:** a dark-first canvas where saved content supplies the colour; one accent reserved for the primary action; semantic tokens from day one; an annual "your year in saves" recap. **Don't copy:** Spotify Mix and Circular (proprietary or licensed); Spotify green on dark; Wrapped's name and its story/card format.

## 6. Duolingo (brand guidelines, Feather, illustration, Rive)

**Principles.** The voice has four qualities: Expressive, Playful, Embracing and Worldly. Expressive means simple words for big feelings. Embracing means being the learner's cheerleader. Tone changes with the reader's state of mind; the voice does not [V](https://web.archive.org/web/20250123182206/https://design.duolingo.com/). The brand is described as highly visual, with illustration as the default style [V snapshot]. The 2026 core-tabs refresh adds that craft is what makes a product delightful. Consistency has to have a purpose: header art was cut wherever it communicated nothing [V](https://blog.duolingo.com/core-tabs-redesign/).

| Dimension | What they do |
|---|---|
| Colour | Core colours come straight from Duo: **Feather Green #58CC02** (primary), Mask Green #89E219, Eel #4B4B4B for type and Snow #FFFFFF for backgrounds. The guidance is to lean toward green when unsure [V snapshot]. Every colour has an animal name; there are about 40 swatches. Examples: Macaw #1CB0F6, Cardinal #FF4B4B, Bee #FFC800, Fox #FF9600, Beetle #CE82FF and Humpback #2B70C9. Neutrals are Polar #F7F7F7, Swan #E5E5E5, Hare #AFAFAF and Wolf #777777 [V snapshot]. Secondary colours are for "splashes of delight" and full-bleed backgrounds; neutrals only add hierarchy [V snapshot]. The app is white-background first [V snapshot]. |
| Type | **Feather Bold** is bespoke, made with Johnson Banks and Fontsmith in 2019 [U](https://www.thedrum.com/news/2019/09/17/language-tool-duolingo-message-following-rebrand). Use it for short shouty headlines only, in lowercase, with 100–110% leading. Past about 10 words, switch to **DIN Next Rounded**, at 140% leading. Feather is set about 150% the size of DIN, and the two are never mixed in one sentence. The free fallback is Nunito [V snapshot]. |
| Shape | All illustration uses three primitives: the rounded rectangle, the circle and the rounded triangle. Every shape has rounded edges; pointy shapes are out. Use the fewest shapes possible and vary their size for "rhythm" [V snapshot]. Eyes are geometric, never ovals [V snapshot]. UI radii are not published. Cards and buttons look about 12–16px with a solid bottom "lip" [U]. |
| Space | No published grid. The 2026 refresh replaced containers with whitespace and cut the number of type styles [V](https://blog.duolingo.com/core-tabs-redesign/). |
| Depth | Illustration is on a flat perspective. Shadows are pill shapes, never ovals (ovals imply perspective), and always darker than the surface below [V snapshot]. The app's buttons are chunky and "pressable", with a darker bottom edge [U]. |
| Motion | Characters are animated in **Rive**. 10 World Characters share 20+ visemes (mouth shapes). Two state machines run together: one for pose, one for mouth. They are driven by phoneme timing data rather than video, on Android, iOS and web [V](https://blog.duolingo.com/world-character-visemes). Streak milestones go through several rough-animation passes to tune rhythm and energy [V](https://blog.duolingo.com/streak-milestone-design-animation). Illustrations were made flatter and simpler in 2019 partly so they would be easier to animate [U](https://www.designweek.co.uk/issues/2-6-january-2019/duolingo-owl-receives-makeover-as-app-becomes-more-gamified). |
| Illustration | Characters stay deliberately simple so they scale in size and in production; hands are mostly circles. Never use grey as an illustration base because it reads as lifeless; use light pastels instead. Keep each piece to a few colours [V snapshot]. |
| Imagery | Photography shows real learners, ideally with a touch of green [V snapshot]. |
| Signature | **Duo**, a mascot with a persona: persistent, guilt-tripping, "extra". The guidelines openly credit this with open rates and retention [V snapshot]. Also the streak flame and celebration screens. |
| Voice | Playful, punny and a little cheeky. Duo's guilt trips are a deliberate tone tool [V snapshot]. |
| Accessibility | Guidelines describe inclusion as a value (free for everyone) but give no published contrast rules [V snapshot]. White text on Feather Green is low contrast [U]. |

**The bet.**
1. *Mascot as the brand.* An emotional hook that drives retention. Trade-off: it's expensive to animate, the guilt can tip into annoying, and it narrows the tone range.
2. *Maximal colour from a named palette.* Trade-off: real accessibility work is needed, and the result reads as a game more than a tool.
3. *Rounded, three-shape geometry across type, illustration and UI.* Trade-off: it's hard to look serious, premium or dense.
4. *Celebration as UX* (streaks, milestones). Trade-off: it only works if the core loop happens daily.

**Borrow:** a small named palette with clear roles (core, secondary, neutral); one shape grammar shared by icons, illustration and UI; a "few shapes, rounded corners" rule for spot illustrations; a type pairing where display type is used only for short lines; voice qualities defined as adjective plus behaviour; Rive for small, stateful animations. **Don't copy:** Feather Bold, Duo or any owl or mascot persona, Feather Green with chunky lipped buttons (the most-cloned look of the decade), and guilt-trip notifications.

## 7. Linear (Method, redesigns, the "Linear style")

**Principles.** The Linear Method is mostly about how to work: scope projects down, write issues rather than user stories, build with users, keep launching [V](https://linear.app/method). Its stance on quality is a call to revive the craft of building quality software [V](https://linear.app/method). The 2024 reset argues for redesigning the whole product every 2–3 years, not module by module [V](https://linear.app/now/a-design-reset). The 2026 refresh adds two rules. Secondary UI should recede rather than compete for attention it hasn't earned. Structure should be felt more than seen [V](https://linear.app/now/behind-the-latest-design-refresh).

| Dimension | What they do |
|---|---|
| Colour | Near-monochrome. Themes are **generated in LCH from 3 inputs (base, accent, contrast)** instead of 98 hand-set variables. Contrast is a slider, which gives high-contrast themes for free [V](https://linear.app/now/how-we-redesigned-the-linear-ui). In 2026 the greys moved from cool blue-ish to warmer, less saturated [V](https://linear.app/now/behind-the-latest-design-refresh). Dark surfaces step #08090A → #0F1011 → #141516 → #191A1B. The accent is indigo #5E6AD2, with #7170FF in dark [V live CSS]. |
| Type | Inter Display for headings and Inter for everything else [V](https://linear.app/now/how-we-redesigned-the-linear-ui). Live CSS uses Inter Variable with odd variable weights (400, 510, 590, 680), Berkeley Mono for code and Tiempos Headline as a serif display face [V live CSS]. App-scale sizes are 11/12, 13, 14, 15/16 and 18px, with titles at 20, 24 and 36px. Tracking is −0.012em on titles [V live CSS]. |
| Shape | Radius tokens are 4, 6, 8, 12, 16, 24 and 32px plus pill [V live CSS]. The 2026 refresh rounded tabs and dividers [V](https://linear.app/now/behind-the-latest-design-refresh). |
| Space | High density on purpose. The refresh's job was to keep the density without overwhelming people: the sidebar is dimmed "a few notches", there are fewer icons, coloured team-icon backgrounds were removed, and separators are fewer [V](https://linear.app/now/behind-the-latest-design-refresh). |
| Depth | In dark, depth comes from surface lightness steps, and the shadow tokens are switched off. Light theme uses soft shadows, e.g. 0 7px 24px at 6% black [V live CSS]. On mobile (2025), a custom glass material: blur, then gradient, then a specular highlight with a moving virtual light. Refraction was left out because it hurts legibility in dense UI, and Increase Contrast swaps the glass for solid outlines [V](https://linear.app/now/linear-liquid-glass). |
| Motion | Fast and nearly invisible: quick transitions 100ms, regular 250ms, highlight in 0ms and out 150ms [V live CSS]. Touch feedback is a slight lift [V](https://linear.app/now/linear-liquid-glass). |
| Icons | Small, monochrome and redrawn as a set. The 2026 refresh made them smaller and fewer [V](https://linear.app/changelog/2026-03-12-ui-refresh). |
| Imagery | Almost none in product. The marketing site is dark with glowing product shots [U]. |
| Signature | The command menu (⌘K) and keyboard-first everything; speed as a feature [U]. The generated theme system [V](https://linear.app/now/how-we-redesigned-the-linear-ui). |
| Voice | Terse, confident and opinionated. There are naming rules: "Linear", never "Linear app" [V](https://linear.app/brand). |
| Accessibility | Contrast is a theme variable [V](https://linear.app/now/how-we-redesigned-the-linear-ui). Glass respects Increase Contrast [V](https://linear.app/now/linear-liquid-glass). Live CSS has 19 reduced-motion rules [V live CSS]. |

**Influence.** Since about 2021 the "Linear style" (near-black canvas, Inter, a hairline border, one indigo accent, subtle glows, dense lists) has been cloned widely across SaaS sites [U]. That makes it the default look of dev tools, not a differentiator.

**The bet.**
1. *Speed and density as the brand.* Trade-off: it intimidates casual users, and each new feature adds noise that has to be pruned.
2. *Generated colour (LCH, 3 inputs).* Trade-off: less hand-tuned character per theme, more tooling upfront.
3. *Restraint: monochrome plus one accent, no illustration.* Trade-off: easy to imitate, and it reads as cold to consumers.
4. *Periodic whole-product resets.* Trade-off: these need CEO backing and a 6-week-plus freeze-like effort.

**Borrow:** perceptual (LCH/OKLCH) palette generation from a few inputs with a contrast dial; fast motion tokens (100/250ms); depth by surface lightness in dark mode; the habit of pruning icons and dividers; keyboard-style speed, which on Android means a search bar that is always one tap away. **Don't copy:** the full dark-SaaS look (generic and cold for a consumer app), the Linear mark, and Berkeley Mono or Tiempos (licensed).

## 8. Stripe (stripe.com, Söhne, gradient, Stripe Press)

**Principles.** Craft writing from engineers and designers: colour that is accessible by construction [V](https://stripe.com/blog/accessible-color-systems), and animation that should never get in the way [V](https://stripe.com/blog/connect-front-end-experience). For third-party apps, custom styling is limited on purpose to protect consistency and accessibility; brand expression is confined to one colour bar and icon [V](https://docs.stripe.com/stripe-apps/design).

| Dimension | What they do |
|---|---|
| Colour | Mostly white and slate, with one brand violet ramp: brand-600 **#533AFD**, brand-500 #665EFD, and so on [V live CSS]. The wordmark may only be slate, blurple or white [V](https://stripe.com/newsroom/brand-assets). The colour system was built in CIELAB. Any two colours 5 or more levels apart pass contrast for small text, and 4 or more levels apart pass for icons and large text [V](https://stripe.com/blog/accessible-color-systems). Dark appears on product pages and the `night` Elements theme [V](https://docs.stripe.com/elements/appearance-api). |
| Accent role | Gradients carry the brand. Live CSS has an accent gradient running #BDB4FF → #643AFD → #533AFD, plus "sunrise", "sunset" and "pre-dawn" gradient variants [V live CSS]. The famous animated WebGL mesh "wave" (around 2020) was reportedly hard to scale and has since been reworked [U](https://pod.wave.co/podcast/y-combinator-startup-podcast/stripe-head-of-design-katie-dill-breaks-down-their-new-website). |
| Type | **Söhne** (Klim; licensed, not bespoke), loaded as `sohne-var`, with Source Code Pro for code [V live CSS]. Headings are **weight 300 (light)** with −0.01 to −0.02em tracking and line-height 1.05–1.2 [V live CSS]. Light weight at large sizes is the signature. Body is 400, with 500–600 for UI [V live CSS]. |
| Shape | Radii are xs 2px, sm 4px, md 6px (cards, nav), lg 16px, xl 32px and pill. Buttons are 2–4px [V live CSS]. Elements defaults to 4px radius [V](https://docs.stripe.com/elements/appearance-api). Diagonal skews, e.g. skewY(−12deg) stripes, were a 2017-era motif [V](https://stripe.com/blog/connect-front-end-experience). |
| Space | A 4px-based scale (2, 4, 6, 8, 12, 16 … 160px) [V live CSS]. Elements uses a 2px `spacingUnit` that everything derives from [V](https://docs.stripe.com/elements/appearance-api). Marketing pages are airy, with bento grids [U]. |
| Depth | Layered, cool-tinted, very soft shadows, e.g. 0 1px 1px at 3% plus 0 3px 6px rgba(18,42,66,.02) [V](https://docs.stripe.com/elements/appearance-api). The large shadow is two stacked layers (0 15px 40px and 0 5px 20px, spread −2px) [V live CSS]. |
| Motion | Custom easings only. Use transform and opacity; most animations under 500ms; respect reduced motion. A signature slide is 800ms on cubic-bezier(.2,1,.2,1) [V](https://stripe.com/blog/connect-front-end-experience). Live tokens include 300ms reveals on (.25,1,.5,1), 800ms cards on (.165,.84,.44,1) and a 360ms accordion [V live CSS]. Elements has a `disableAnimations` switch [V](https://docs.stripe.com/elements/appearance-api). |
| Illustration | Pure-CSS product illustrations under 1KB, 3D CSS cubes and code-as-art [V](https://stripe.com/blog/connect-front-end-experience). |
| Imagery | Product UI as the hero, plus customer logos. Little stock photography [U]. |
| Signature | The gradient, light-weight Söhne headlines, and **Stripe Press**: 21 beautifully made books, a long-term reputation play [V](https://stripe.press/). |
| Voice | Precise, plain and a little literary. The mission is to increase the GDP of the internet [V](https://stripe.com/newsroom/brand-assets). |
| Accessibility | Contrast by construction [V](https://stripe.com/blog/accessible-color-systems). A 16px minimum for mobile inputs [V](https://docs.stripe.com/elements/appearance-api). Live CSS has 8 reduced-motion rules [V live CSS]. |

**The bet.**
1. *Craft as proof of trust:* if the website is this precise, the payments must be too. Trade-off: very high cost per page, and the advantage depends on talent.
2. *Light display type plus gradient colour:* soft and premium where competitors are bold. Trade-off: light weights lose contrast at small sizes, and gradients get copied.
3. *A colour system with maths guarantees.* Trade-off: less freedom to pick "nice" one-off colours.
4. *Content as brand (Press, docs).* Trade-off: a years-long payoff that is hard to measure.

**Borrow:** a level-based palette where "N steps apart" guarantees contrast; 4px spacing with a 2px half-step; custom easing curves plus a reduced-motion kill switch; two-layer, cool-tinted soft shadows; brand expression held to a few controlled places. **Don't copy:** Söhne (licensed); the blurple-to-orange mesh wave (trademark-adjacent and over-cloned); skewed stripe backgrounds.

---


## Lessons for a consumer app

From Apple, Material, Airbnb and Uber:

1. **Make search the hero shape, in the thumb zone.** Apple gave search its own bottom tab in iOS 26. Airbnb's 66px full pill is its most recognisable element. Snipple's "type what you remember" field should be the one full-radius, highest-emphasis shape on screen, with everything else quieter.
2. **Keep the chrome calm, because the content is loud.** A library of reel thumbnails is already very colourful. Apple says colourful content calls for monochrome bars; Uber and Airbnb keep chrome to neutrals. Use neutrals plus **one** accent, kept for the primary action and match highlights. Apply colour to the button background, not the label.
3. **Write a small token scale before drawing screens.** Use a 4dp root (Uber, M3), a 6–8 step radius ramp that scales with component size, and the nesting rule *outer radius − padding = inner radius* (M3, Apple, Uber all say this). Don't put large radii on dense cards (M3 warning).
4. **Use springs, in two kinds.** Spatial springs may bounce. Effects springs (colour, opacity) never overshoot (M3; Airbnb ships the same idea as live tokens). Default to M3 *standard* (calm) and keep *expressive* bounce for one or two hero moments. Fall back to cross-fades under Reduce Motion.
5. **Design one or two hero moments, not twenty.** M3's rule, and Airbnb's animated tab icons show the payoff. Snipple's obvious one is **"found it"**: the result resolving out of the search. A second could be the save confirmation from the share sheet. Lottie is free and native on Android.
6. **Type can carry the brand without a custom font.** Material lets a brand face set Display and Headline while a plain face sets Body. Use emphasized (heavier) styles for selected and unread states. Add a mono or tabular style for timestamps and durations (Uber Move Mono). Base the sizes on M3 sp values so Android Dynamic Type works.
7. **Fake glass cheaply on Android.** Uber's Base 2.0 uses translucency with a 1px white border and *no blur*, because blur isn't reliable across platforms. That gets the "floating over content" feel for a bottom search bar over a thumbnail grid without the cost of Liquid Glass or the iOS-port look.
8. **Treat accessibility and voice as part of the design.** Targets 48dp minimum, text to 200%, contrast checked in light *and* dark, no meaning carried by colour alone, and every sheet titled (Uber tested this with blind riders). Write the voice in Uber's "X, but never Y" form and follow Apple's verb-first buttons with no "oops". Expressive research warns that dropping text labels hurts usability, so icon plus label stays on key actions.

**Not to copy, anywhere:** SF Pro, SF Symbols, New York, Liquid Glass materials, Cereal, Uber Move, Rausch, the Bélo, the Uber wordmark. Free to use: Roboto and Roboto Flex, Material Symbols (Apache 2.0), Lottie, and the M3 tokens and specs.


From Spotify, Duolingo, Linear and Stripe:

1. **Let saved content supply the colour** (Spotify). Keep the chrome neutral and let thumbnails be the palette. Pull an accent from each thumbnail for detail views.
2. **One accent, one job.** Reserve the brand colour for the primary actions, Save and Search. Choose the text colour on it for contrast, as Spotify did with black on green, rather than darkening the brand colour.
3. **Generate the palette perceptually** (Linear's LCH, Stripe's CIELAB). Use OKLCH ramps with a rule that N steps apart guarantees AA contrast. Dark and light themes then come almost for free, and so does a contrast setting.
4. **Semantic tokens from day one** (Spotify's lesson). Name tokens like `action-primary-bg` and `surface-raised`, never `green-500`, so rebrands and accessibility fixes stay safe.
5. **Density with calm** (Linear). A library is a list problem. Show rich rows, recede the chrome, prune dividers and icons, and use 100–250ms motion so search feels instant.
6. **One shape grammar** (Duolingo). Pick a radius family (e.g. 8, 12 and 20px plus pill) and a few primitives, and apply them to icons, cards, empty-state art and the logo so everything rhymes.
7. **A personality, not a mascot.** Write the voice as 3–4 adjective-plus-behaviour pairs (Duolingo), sentence case, short (Spotify). The "finding" moment can be witty, but never guilt-trip.
8. **Own one recurring moment.** Snipple's version of Wrapped or the streak could be a monthly or yearly recap of what you saved and actually found again. Build it as a shareable card from day one. Use Rive for small stateful animations (Duolingo), and include a reduced-motion switch (Stripe).

Avoid entirely: proprietary or licensed faces (Spotify Mix, Circular, Feather, Söhne, Berkeley Mono, Tiempos), the Duo owl and any guilt mascot, the Spotify-green-on-black combination, Stripe's mesh-gradient wave, and wholesale "Linear-style" dark SaaS.

