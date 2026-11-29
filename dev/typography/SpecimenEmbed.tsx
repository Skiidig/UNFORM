import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { BODY_COPY, MONO_LABELS, TAGLINE_LINES, WORDMARK, type DisplayCandidate, type SupportingKey } from './specimenData'
import { capHeight, familyAvailable, type Calibration } from './measure'
import { useFontsReady } from './useFontsReady'
import { HeroTypeStudy } from './HeroTypeStudy'

/*
 * Narrow view rendered inside a same-origin iframe for the responsive sweep
 * and the hero-context comparison. It reports what it actually measured back
 * to the parent page through a hidden output element, using the content-box
 * width that container query units resolve against.
 */

export type SpecimenEmbedProps = {
  readonly kind: 'wordmark' | 'hero'
  readonly display: DisplayCandidate
  readonly calibration: Calibration
  readonly supporting: SupportingKey
}

type EmbedReport = {
  readonly kind: string
  readonly viewport: number
  readonly container: number
  readonly fontSize: number
  readonly textWidth: number
  readonly ratio: number
  readonly capHeight: number
  readonly tracking: number
  readonly lineHeight: number
  readonly overflow: boolean
  readonly faceLoaded: boolean
}

function measureWordmark(root: HTMLElement): EmbedReport | null {
  const stage = root.querySelector<HTMLElement>('[data-stage]')
  const wordmark = root.querySelector<HTMLElement>('[data-wordmark]')
  if (!stage || !wordmark) return null

  const stageContentWidth = (() => {
    const style = window.getComputedStyle(stage)
    return (
      stage.clientWidth -
      Number.parseFloat(style.paddingLeft) -
      Number.parseFloat(style.paddingRight)
    )
  })()
  if (stageContentWidth <= 0) return null

  const style = window.getComputedStyle(wordmark)
  const fontSize = Number.parseFloat(style.fontSize)
  const range = document.createRange()
  range.selectNodeContents(wordmark)
  const textWidth = range.getBoundingClientRect().width
  const tracking = Number.parseFloat(style.letterSpacing) / (fontSize || 1)
  const lineHeightPx = Number.parseFloat(style.lineHeight)

  return {
    kind: '',
    viewport: window.innerWidth,
    container: stageContentWidth,
    fontSize,
    textWidth,
    ratio: textWidth / stageContentWidth,
    capHeight: capHeight(
      { family: style.fontFamily, weight: Number.parseFloat(style.fontWeight) || 400, style: 'normal' },
      fontSize || 100,
    ),
    tracking: Number.isFinite(tracking) ? tracking : 0,
    lineHeight: fontSize > 0 && Number.isFinite(lineHeightPx) ? lineHeightPx / fontSize : 0,
    overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
    faceLoaded: familyAvailable(
      style.fontFamily.split(',')[0] ?? style.fontFamily,
      Number.parseFloat(style.fontWeight) || 400,
    ),
  }
}

export function SpecimenEmbed({ kind, display, calibration, supporting }: SpecimenEmbedProps) {
  const fontsReady = useFontsReady()
  const rootRef = useRef<HTMLDivElement>(null)
  const [report, setReport] = useState<string>('pending')

  useEffect(() => {
    if (!fontsReady) return

    let frame = 0
    const run = (): void => {
      const root = rootRef.current
      if (!root) return
      const measured = measureWordmark(root)
      if (!measured) return
      setReport(
        JSON.stringify({
          ...measured,
          kind,
          tracking: calibration.trackingEm,
          lineHeight: calibration.lineHeight,
        } satisfies EmbedReport),
      )
    }

    run()
    const onResize = (): void => {
      if (frame !== 0) cancelAnimationFrame(frame)
      frame = requestAnimationFrame(run)
    }
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      if (frame !== 0) cancelAnimationFrame(frame)
    }
  }, [fontsReady, kind, calibration, display, supporting])

  return (
    <div className="embed-root" data-support={supporting} ref={rootRef}>
      {kind === 'hero' ? (
        <HeroTypeStudy display={display} calibration={calibration} supporting={supporting} />
      ) : (
        <div
          className="embed-stage"
          data-stage
          style={{ '--embed-scale': String(calibration.scale) } as CSSProperties}
        >
          <span
            className="embed-wordmark"
            data-wordmark
            style={{
              fontFamily: display.typeface.family,
              fontWeight: display.typeface.weight,
              letterSpacing: `${calibration.trackingEm}em`,
              lineHeight: calibration.lineHeight,
            }}
          >
            {WORDMARK.split('').map((glyph, index) => (
              <span className={glyph === '.' ? 'embed-glyph embed-accent' : 'embed-glyph'} key={`${glyph}-${index}`}>
                {glyph}
              </span>
            ))}
          </span>

          <p className="embed-tagline">
            {TAGLINE_LINES[0]}
            <br />
            {TAGLINE_LINES[1]}
          </p>
          <p className="embed-body">{BODY_COPY}</p>
          <p className="embed-mono">
            {MONO_LABELS.join('  ·  ')}
          </p>
        </div>
      )}

      <output data-report hidden>
        {report}
      </output>
    </div>
  )
}
