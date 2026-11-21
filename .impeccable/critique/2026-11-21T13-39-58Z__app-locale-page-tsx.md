---
target: portfolio homepage
total_score: 21
max_score: 32
na_heuristics: 7,10
p0_count: 0
p1_count: 2
target_identity: "file:C:\\Users\\Pablo\\Desktop\\portfolio\\app\\[locale]\\page.tsx"
target_fingerprint: "sha256:4ffe8bb09d3948d5de112a96f91102e363a9b034c3496a6afbc01436f28062e2"
target_path: "C:\\Users\\Pablo\\Desktop\\portfolio\\app\\[locale]\\page.tsx"
timestamp: 2026-11-21T13-39-58Z
slug: app-locale-page-tsx
---
# Critique — portfolio homepage (`app/[locale]/page.tsx`)

Target: bilingual EN/ES home, reviewed live at 1000×700 (owner viewport) and 390×844, plus 1280×800 detector runs.
Method: dual-agent (A: design review · B: detector + browser evidence).

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|---|---|---|
| 1 | Visibility of System Status | 3 | Availability and filters are clear, but no active-section state and no result count after filtering. |
| 2 | Match System / Real World | 2 | "Web App" vs "Challenge" does not match the actual origin (Frontend Mentor) of three projects; ES says "Maquetador Web" while EN says "Front-end Developer". |
| 3 | User Control and Freedom | 3 | Esc, focus trap and Back work; keyboard PageDown/End/Home do nothing until focus enters the inner scroll pane. |
| 4 | Consistency and Standards | 2 | One conversion is named four ways; the availability pill appears twice in the contact viewport; a 1000px screen gets a desktop hero with a collapsed nav. |
| 5 | Error Prevention | 3 | Nothing destructive, but the mailto is the only conversion path and the address is not copyable in the hero/close. |
| 6 | Recognition Rather Than Recall | 3 | Project affordance is a hover-only arrow (absent on touch) and "Challenge" requires knowing the taxonomy. |
| 7 | Flexibility and Efficiency | n/a | One linear scroll by design; no shortcuts or saved state apply. |
| 8 | Aesthetic and Minimalist Design | 2 | Strong type system, but ghost words collide/clip, the nav becomes a pale slab over the dark section, and the contact close carries duplicate signalling. |
| 9 | Error Recovery | 3 | 404 and image fallbacks exist; nothing else is user-recoverable. |
| 10 | Help and Documentation | n/a | No docs/onboarding needed for a five-section portfolio. |
| **Total** | | **21/32** | **66% — Acceptable** |

## Design Specificity Verdict

**LLM assessment:** The shell is authored for this person: PABLO reversed out of a black block, Inter Tight 900 at 0.85 leading, a real video portrait, and an Experience section written from a real trade ("From installations to interfaces", Galician/Spanish/English, gas and refrigeration dates). No stock portfolio ships that combination. The middle of the page is category-interchangeable: six Frontend Mentor challenges as six 16:10 screenshots, a generic tagline, a toolkit word list and a mailto would work for any junior front-end.

**Deterministic scan:** Source scan of `app` + `components` returned **0 findings** (exit 0). The rendered-DOM pass is where the evidence is: `/en` @1280×800 → 4 findings (`low-contrast` ×2, `undersized-ui-text` ×2); `/en` @390 → 2 `low-contrast`; `/es` @390 → 2 `low-contrast` + 1 `tiny-text`. The two real contrast hits are the Experience `<h3 className="eyebrow text-paper/60">` labels at `components/experience/ExperienceSection.tsx:53` and `:62`: rendered `#707070` on `#171614` = **3.65:1** at 11px. Root cause: `.eyebrow` sets `color: var(--color-muted)` in unlayered CSS, which beats the Tailwind `text-paper/60` utility, so the authored lighter tone never renders.

**Visual overlays:** the audit context ran the live overlay successfully: the page accepted script injection and the console reported the two low-contrast nodes at 3.7:1. Overlays were visible only in the isolated audit tab; the user's in-app tab was not modified. The live server was stopped and the repository is clean.

**False positives:** the `/es`-only `tiny-text` hit on `StatusPill` is a string-length artefact (same 11px component passes in EN); the 9px nav counters are decorative duplicates, not the functional label. The source scanner missing the contrast issue is a blind spot, not a clean result.

## Overall Impression

A memorable, confident opening followed by evidence that undersells it. The first viewport and the Experience panel feel art-directed; the Work section, the close and the navigation plumbing are where the craft claim slips. The single biggest opportunity is to make the project evidence as authored as the nameplate.

## What's Working

1. **The h1 is a designed object, not text.** Reversed PABLO block, black BERMEJO, tight leading and a real moving portrait; the full hero fits at 1000×700 without scrolling.
2. **The Experience panel has editorial rhythm.** Hard cut to night, a three-column baseline grid, hairline rules and an honest bridge line; type and content agree there.
3. **The toolkit is a type specimen, not a logo wall.** Display-size word lists, hairline grouping and the spoken-language list add human context for free.

## Priority Issues

### [P1] Scrolling is hijacked by an inner pane
- **What:** the page scrolls inside `.scroll-root` with `html, body { overflow: hidden }`; the pane has no `tabindex`, name or role.
- **Why it matters:** PageDown/End/Home appear dead for keyboard users until they click inside; screen readers meet an unexpected scroll container.
- **Fix:** scroll the window with a sticky nav, or add `tabindex="0"`, `role="region"` and an accessible name to the pane plus explicit key handling.
- **Suggested command:** `$impeccable audit`

### [P1] At 1000px the primary nav disappears while the hero is already desktop
- **What:** hero switches at 920px, nav links/menu at 1024px (`lg`), toolkit too. At 1000×700: desktop hero, hamburger nav.
- **Why it matters:** the most common laptop width hides Work/Experience/Contact one tap away and reads as a chimera.
- **Fix:** unify the breakpoint token (920px) or move to container queries so hero, nav and sections change together; verify 1000 and 1024.
- **Suggested command:** `$impeccable adapt`

### [P2] Anchor targets land under the sticky nav, and the nav breaks over the dark section
- **What:** all sections use `scroll-mt-0`; `#experience` lands with the h2 cap under the 87px bar. The nav's `bg-paper/80` over `#171614` renders as a pale slab.
- **Why it matters:** clicking "Experience" shows a visibly cut heading, and the one dramatic dark panel loses its edge.
- **Fix:** `scroll-margin-top` equal to nav height on every target; dark-aware nav (inverted text and solid night background) while over the dark section.
- **Suggested command:** `$impeccable layout`

### [P2] Work evidence is mislabelled and low-resolution
- **What:** three projects carry `category: 'real'` and render as "Web App" although their own Context is Frontend Mentor; covers are 500×312 screenshots forced into 16:10 with overlay tags covering headers and rows sliced mid-height.
- **Why it matters:** a recruiter cannot separate client work from coursework, and a client sees unedited screenshots where craft should be demonstrated.
- **Fix:** label truthfully ("Challenges" vs "Product UI", the latter only with a client), add one outcome line per card, and replace crops with purpose-made 16:10 covers or `object-position: top` plus a safe zone.
- **Suggested command:** `$impeccable polish`

### [P3] The close repeats itself and underweights the conversion
- **What:** availability pill appears twice in the contact viewport; 14px body under a 104px headline; 44px mailto pill; the same destination is called "Let's work together", "Let's Talk", "Email me" and "Contact Me".
- **Why it matters:** the decision moment is the quietest element, and four names force the visitor to infer equivalence.
- **Fix:** remove the in-section pill, raise body to 16–18px, make the mailto the dominant action with the address visible and copyable, and collapse all CTA copy to one verb.
- **Suggested command:** `$impeccable clarify`

## Persona Red Flags

**Casey — mobile 390×844:** the portrait fills the first screen above the role line; the hamburger is the only route to sections; "Experience" drops the h2 under the bar; 500px desktop screenshots in 350px cards make each project's UI text illegible.

**Jordan — first-timer:** cannot tell coursework from client work: the card says "Challenge" without explanation, the detail page pairs "/Web App" with "CONTEXT Frontend Mentor" on one screen. The hero sells a service but never states scope or process.

**Sam — accessibility / reduced motion:** with `prefers-reduced-motion: reduce` the video still autoplays (`paused:false`, `currentTime:0.205`), and the pause control is 40×40 and hover-only at ≥1024px; PageDown/End do nothing without focusing the pane.

## Minor Observations

1. The portrait has no `poster`, so the first impression is a random frame (tongue-out or eyes-closed on consecutive loads).
2. "Email ↗" reuses the external-link arrow for a mailto and measures 38px wide.
3. EN "Front-end Developer" vs ES "Maquetador Web" (and meta titles) split the positioning by language.
4. Nav counters `[06]`/`[03]` render at 9px and disappear entirely at 1000px because the nav is collapsed.

## Questions to Consider

- If the loop opens on the tongue-out frame, what does a recruiter conclude before it settles?
- What would one "problem → decision → result" case do that six cropped screenshots cannot?
- The page is designed as one paper scroll but implemented as a hidden overflow div; what else is held together by a container rather than by structure?
