/*
 * UNF-004B visual foundation specimen (development only).
 *
 * Every class below is a real production class from tokens.css, fonts.css,
 * global.css, layout.css, and primitives.css. The demo-* classes are the only
 * specimen-local styles and exist purely to frame the production components.
 * Nothing here duplicates production implementation and nothing here animates.
 */

const SWATCHES: readonly { readonly name: string; readonly hex: string; readonly mod: string }[] = [
  { name: 'Royal Blue', hex: '#191970', mod: 'blue' },
  { name: 'Nitro Orange', hex: '#FB5607', mod: 'orange' },
  { name: 'Whiteout', hex: '#E9ECEF', mod: 'whiteout' },
]

function SectionTop({ left, right }: { readonly left: string; readonly right: string }) {
  return (
    <div className="u-sectiontop">
      <span className="u-micro">{left}</span>
      <span className="u-micro">{right}</span>
    </div>
  )
}

export function FoundationBoard() {
  return (
    <main className="board board--page u-page">
      <header className="u-section">
        <p className="u-micro">UNFORM / VISUAL FOUNDATION / DEVELOPMENT SPECIMEN</p>
        <h1 className="u-display-lg board__title">
          VISUAL
          <br />
          FOUNDATION.
        </h1>
        <p className="u-body-copy board__lede">
          The actual production design tokens, fonts, layout primitives, and interaction
          components, straight from src/styles. This page validates the foundation; it is not
          the production site and ships nowhere.
        </p>
      </header>

      <section className="u-section" aria-labelledby="colors-heading">
        <SectionTop left="01 / BASE COLORS" right="EXACTLY THREE" />
        <h2 className="u-micro demo-heading" id="colors-heading">
          The locked palette. No fourth color, no pure black, no pure white.
        </h2>
        <ul className="demo-swatches">
          {SWATCHES.map((swatch) => (
            <li className={`demo-swatch demo-swatch--${swatch.mod}`} key={swatch.name}>
              <span className="u-micro">{swatch.name}</span>
              <span className="u-micro">{swatch.hex}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="u-section" aria-labelledby="type-light-heading">
        <SectionTop left="02 / EDITORIAL TYPE — LIGHT FIELD" right="ARCHIVO 900 / 800" />
        <h2 className="u-micro demo-heading" id="type-light-heading">
          Heading roles on the Whiteout surface, with reference-derived scales.
        </h2>

        <p className="u-display-md demo-type-block">
          WE DON'T
          <br />
          FOLLOW FORM.
          <br />
          <em className="u-underline-accent">WE REDEFINE IT.</em>
        </p>
        <p className="u-micro demo-caption">.u-display-md — manifesto · clamp(32px, 9.3cqw, 80px) · 900 · −0.075em · 0.94</p>

        <p className="u-display-lg demo-type-block">SELECTED WORK.</p>
        <p className="u-micro demo-caption">.u-display-lg — selected work / capabilities · clamp(37px, 10cqw, 74px) · 900 · −0.08em · 0.85</p>

        <p className="u-display-service demo-type-block">01 / Digital experiences</p>
        <p className="u-micro demo-caption">.u-display-service — capability triggers · clamp(20px, 5.5cqw, 40px) · 800 · −0.045em</p>

        <p className="u-body-copy demo-type-block">
          Editorial support copy at the reference 13px/1.65 baseline. UNFORM explores the space
          between graphic identity, digital environments and contemporary culture, built around
          curiosity, experimentation and a refusal to stand still.
        </p>

        <p className="u-body-hero demo-type-block">
          Hero supporting copy at the approved clamp(12px, 1.2cqw, 17px) baseline with a 310px
          measure.
        </p>

        <p className="u-micro">INDEPENDENT DIGITAL STUDIO · DESIGN / CULTURE / TECHNOLOGY · 10PX IBM PLEX MONO 400 · 0.04EM</p>
      </section>

      <section className="u-section u-surface--blue" aria-labelledby="type-dark-heading">
        <SectionTop left="03 / DISPLAY — BLUE FIELD" right="ARCHIVO BLACK / 900 ITALIC" />
        <h2 className="u-micro demo-heading" id="type-dark-heading">
          Whiteout display on Royal Blue, plus the kinetic italic accent.
        </h2>

        <p className="u-display-xl demo-type-block">
          LET'S
          <br />
          UNFORM
          <br />
          IT.
        </p>
        <p className="u-micro demo-caption">.u-display-xl — closing · clamp(54px, 16cqw, 115px) · 900 · −0.09em · 0.79</p>

        <p className="u-kinetic demo-type-block">
          IN <span className="u-wordmark__accent">MOTION.</span>
        </p>
        <p className="u-micro demo-caption">.u-kinetic — campaign accent · clamp(50px, 15cqw, 115px) · 900 italic · −0.09em · 0.77</p>

        <div className="demo-stage">
          <p className="u-wordmark" aria-label="UNFORM.">
            UNFORM<span className="u-wordmark__accent">.</span>
          </p>
        </div>
        <p className="u-micro demo-caption">
          .u-wordmark — approved hero baseline · clamp(50px, 21cqw, 440px) · Archivo Black 400 · −0.095em · 0.76 ·
          nowrap · −1% inline bleed. The glyph run measures about 95% of the container, matching the reference's
          measured lockup proportion. Type only; the hero composition is UNF-005.
        </p>

        <div className="u-rule u-rule--soft demo-type-block" role="presentation" />

        <p className="u-micro">
          SCROLL TO EXPERIENCE <span aria-hidden="true">·</span> 01 / ∞ — the infinity and arrow
          glyphs come from the IBM Plex Mono symbols subset.
        </p>
      </section>

      <section className="u-section u-surface--blue" aria-labelledby="controls-dark-heading">
        <SectionTop left="04 / CONTROLS — BLUE FIELD" right="FOCUS: WHITEOUT RING" />
        <h2 className="u-micro demo-heading" id="controls-dark-heading">
          Filled, outlined, and circular actions on Royal Blue. Tab through to verify focus.
        </h2>

        <div className="demo-controls">
          <button className="u-btn u-btn--accent" type="button">
            LET'S TALK ↗
          </button>
          <button className="u-btn u-btn--outline" type="button">
            ENTER EXPERIENCE ↗
          </button>
          <a className="u-link u-body-copy" href="#controls-dark-heading">
            A text link on the blue field
          </a>
          <button className="u-cta-circle" type="button" aria-label="Explore campaign">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path
                d="M6 6 L17.2 17.2 M17.2 9.4 V17.2 H9.4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              />
            </svg>
          </button>
        </div>

        <p className="u-micro demo-caption">
          .u-btn--accent · .u-btn--outline (fills on hover) · .u-link (underline doubles on hover) · .u-cta-circle
          (rotates 35° and grows 8% on hover). Hover is an enhancement; keyboard operation needs none of it.
        </p>
      </section>

      <section className="u-section" aria-labelledby="controls-light-heading">
        <SectionTop left="05 / CONTROLS — LIGHT FIELD" right="FOCUS: ROYAL BLUE RING" />
        <h2 className="u-micro demo-heading" id="controls-light-heading">
          The same primitives on Whiteout, including disabled states.
        </h2>

        <div className="demo-controls">
          <button className="u-btn u-btn--inverse" type="button">
            START A CONVERSATION ↗
          </button>
          <button className="u-btn u-btn--outline" type="button">
            ENTER EXPERIENCE ↗
          </button>
          <a className="u-link u-body-copy" href="#controls-light-heading">
            A text link on the light field
          </a>
        </div>

        <div className="demo-controls">
          <button className="u-btn u-btn--inverse" type="button" disabled>
            DISABLED CONVERSATION ↗
          </button>
          <button className="u-btn u-btn--accent" type="button" aria-disabled="true">
            ARIA-DISABLED TALK ↗
          </button>
        </div>

        <p className="u-micro demo-caption">
          Disabled controls hold 40% strength, drop the pointer affordance, and carry the
          disabled or aria-disabled attribute.
        </p>
      </section>

      <section className="u-section u-surface--orange" aria-labelledby="closing-heading">
        <SectionTop left="06 / ACCENT FIELD" right="ROYAL ON ORANGE" />
        <h2 className="u-micro demo-heading" id="closing-heading">
          Nitro Orange surface: Royal Blue text at 4.55:1, no muted text, Royal Blue focus.
        </h2>

        <p className="u-display-lg demo-type-block">UNFORM ORIGINS.</p>
        <p className="u-body-copy demo-type-block">
          There is deliberately no 72% muted text here: Royal Blue at 72% composited over Nitro Orange
          measures about 3.4:1, below the 4.5:1 normal-text threshold, so this surface resolves muted
          text to full Royal Blue.
        </p>

        <div className="demo-controls">
          <button className="u-btn u-btn--inverse" type="button">
            START A CONVERSATION ↗
          </button>
          <button className="u-btn u-btn--outline" type="button">
            BACK TO TOP ↑
          </button>
        </div>
        <p className="u-micro demo-caption">
          Tab here: the focus ring on this field is Royal Blue, never Whiteout (2.75:1) and
          never Nitro Orange (invisible on its own field).
        </p>
      </section>

      <section className="u-section" aria-labelledby="layout-heading">
        <SectionTop left="07 / LAYOUT FOUNDATION" right="5% GUTTER · 700 / 420 BREAKPOINTS" />
        <h2 className="u-micro demo-heading" id="layout-heading">
          Section container, editorial dividers, and asymmetric composition on document scroll.
        </h2>

        <div className="demo-grid">
          <p className="u-body-copy">
            <strong>Section container.</strong> .u-section applies the reference-derived 5%
            gutter with 36px block padding (35px where the reference specifies it). Full-bleed
            color fields carry the surface classes; the page never wraps in a centered card.
          </p>
          <p className="u-body-copy demo-grid-aside">
            <strong>Asymmetry.</strong> Two-column editorial splits such as 2/1 come from
            deliberate spans, not offsets. Container queries at 700px and 420px mirror the
            approved breakpoints, and cqw units track the .u-page container width.
          </p>
        </div>

        <div className="demo-controls">
          <span className="u-rule demo-rule-block" role="presentation" />
          <span className="u-rule u-rule--soft demo-rule-block" role="presentation" />
        </div>
        <p className="u-micro demo-caption">
          .u-rule (strong, currentColor) and .u-rule--soft (decorative alpha of the surface).
        </p>

        <p className="u-body-copy">
          Document scrolling only — no inner 100dvh scroller, no global overflow-x hidden, and
          no scroll hijacking. A future sticky header passes its 58px height through
          --nav-height and the html scroll-padding-top strategy.
        </p>
      </section>

      <footer className="u-section demo-footer">
        <p className="u-micro">
          UNFORM — DEVELOPMENT SPECIMEN / UNF-004B · PRODUCTION STYLES ONLY · NOT PART OF THE
          BUILD
        </p>
        <p className="u-micro">
          Fonts: Archivo Black · Archivo (incl. 900 italic) · IBM Plex Mono 400 — self-hosted
          WOFF2, SIL OFL 1.1. Body copy: system Arial/Helvetica.
        </p>
      </footer>
    </main>
  )
}
