import { useCallback, useLayoutEffect, useRef, type RefObject } from 'react'
import { gsap, ScrollTrigger } from '../../motion/gsap'
import { useMotionContext } from '../../motion/useMotionContext'
import { useMotionPreference } from '../../motion/useMotionPreference'
import {
  OPENING,
  REVEAL_EASE,
  STATIC_FIELD_TRANSFORM,
  frameOpeningState,
  scrollFieldTransform,
  scrollFrameTransform,
  scrollTitleOffset,
} from './heroMotion'

/**
 * UNF-005B hero choreography.
 *
 * Ownership is split so the opening and the scroll never write the same
 * transform channel:
 *
 *   scroll  -> .hero__field-scroll   (group translate + scale)
 *              .hero__frame-motion   (per-frame scroll translate + rotation)
 *              .hero__title          (translateY)
 *   opening -> .hero__frame-open     (per-frame translate + rotation + scale)
 *              .hero__glyph          (translateY through GSAP)
 *              .hero__copy           (opacity + translateY through GSAP)
 *
 * The field uses attribute transforms, exactly like the approved reference, so
 * the resolved DOM is the same markup the static hero shipped with and there is
 * no CSS-transform/attribute collision on SVG.
 *
 * One documented difference from the reference: the reference sums the opening
 * and scroll offsets into a single transform string per frame. Splitting them
 * into nested groups means that, if the reader scrolls during the 1.31s opening,
 * the opening offset is applied inside the frame's scroll rotation instead of
 * before it. The resolved state at any scroll position is identical; only the
 * in-flight path of the first second differs, and it is not visible in practice.
 */

/**
 * Fonts the opening must not start without. The display face carries the
 * monumental lockup and Archivo 900 carries the tagline inside the copy block,
 * so starting the reveal on a fallback face would produce the FOUT the approved
 * font policy exists to prevent.
 */
const REQUIRED_FACES = ['400 1em "Archivo Black"', '900 1em "Archivo"'] as const

/**
 * Bounded font wait. `font-display: block` already keeps the lockup invisible
 * while the face loads, so this only decides when the reveal begins. If the
 * faces are slow or fail, the entrance still runs instead of stalling; the
 * resolved composition is the end state either way.
 */
const FONT_WAIT_MS = 700

/**
 * The entrance plays once per document, not once per mount. A remount (future
 * route return, HMR aside) must not replay it, and neither must a preference
 * flip back to full motion. This is intentionally document-scoped state: it
 * gates the entrance only and never bypasses cleanup, which stays with the GSAP
 * context and the teardown below.
 */
let entrancePlayedInDocument = false

export function useHeroMotion(rootRef: RefObject<HTMLElement | null>): void {
  const preference = useMotionPreference()
  const teardownRef = useRef<(() => void) | null>(null)

  const setup = useCallback((_context: gsap.Context, root: HTMLElement) => {
    const fieldScroll = root.querySelector<SVGGElement>('.hero__field-scroll')
    const frameMotions = Array.from(root.querySelectorAll<SVGGElement>('.hero__frame-motion'))
    const frameOpens = Array.from(root.querySelectorAll<SVGGElement>('.hero__frame-open'))
    const glyphs = Array.from(root.querySelectorAll<HTMLElement>('.hero__glyph'))
    const copy = root.querySelector<HTMLElement>('.hero__copy')
    const title = root.querySelector<HTMLElement>('.hero__title')

    if (!fieldScroll || frameMotions.length === 0 || frameOpens.length === 0) {
      return
    }

    let cancelled = false
    let cancelPendingFontWait: (() => void) | null = null

    const applyScroll = (progress: number) => {
      fieldScroll.setAttribute('transform', scrollFieldTransform(progress))

      frameMotions.forEach((group, index) => {
        group.setAttribute('transform', scrollFrameTransform(progress, index))
      })

      if (title) {
        const offset = scrollTitleOffset(progress)
        title.style.transform = offset === 0 ? '' : `translateY(${offset}px)`
      }
    }

    /**
     * Restores the exact static composition. Runs on every teardown and
     * failure path, including the part-way case where the trigger has already
     * written transforms but the entrance has not started.
     */
    const resetField = () => {
      fieldScroll.setAttribute('transform', STATIC_FIELD_TRANSFORM)

      for (const group of frameMotions) {
        group.removeAttribute('transform')
      }

      for (const group of frameOpens) {
        group.removeAttribute('transform')
        group.removeAttribute('opacity')
      }

      for (const glyph of glyphs) {
        glyph.style.transform = ''
        glyph.style.translate = ''
        glyph.style.rotate = ''
        glyph.style.scale = ''
      }

      if (copy) {
        copy.style.transform = ''
        copy.style.translate = ''
        copy.style.rotate = ''
        copy.style.scale = ''
        copy.style.opacity = ''
      }

      if (title) {
        title.style.transform = ''
      }
    }

    /*
     * Scroll-owned ScrollTrigger. `start: 0` reproduces the reference mapping
     * p = scrollTop / (heroHeight * 0.85) against document scroll; no pin, no
     * second smoothing layer, and a 1:1 write per scroll update (which is what
     * scrub: true would produce, without a redundant tween interpolating the
     * value we would only read back).
     */
    const scrollTrigger = ScrollTrigger.create({
      start: 0,
      end: () => Math.max(1, root.offsetHeight * 0.85),
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        applyScroll(self.progress)
      },
      onRefresh: (self) => {
        applyScroll(self.progress)
      },
    })

    applyScroll(scrollTrigger.progress)

    /*
     * Register teardown before the entrance is built. If entrance setup throws
     * after this point, the catch below restores the attribute state that the
     * trigger has already written; `gsap.context` still owns and reverts the
     * trigger itself when the error is reported.
     */
    teardownRef.current = () => {
      cancelled = true
      cancelPendingFontWait?.()
      cancelPendingFontWait = null
      resetField()
    }

    /*
     * Entrance. The timeline is built synchronously inside the context so the
     * scope owns it, and only playback is deferred to font readiness. The
     * pre-entrance pose is applied before the timeline exists, so the first paint
     * is already the opening state rather than the resolved composition.
     */
    const playEntrance = () => {
      const fieldState = { progress: 0 }

      const renderOpening = () => {
        frameOpens.forEach((group, index) => {
          const state = frameOpeningState(fieldState.progress, index)
          group.setAttribute('transform', state.transform)
          group.setAttribute('opacity', String(state.opacity))
        })
      }

      const clearOpening = () => {
        for (const group of frameOpens) {
          group.removeAttribute('transform')
          group.removeAttribute('opacity')
        }
      }

      renderOpening()

      /*
       * The pre-entrance states are applied synchronously rather than left to
       * `from()` immediateRender, because this timeline is created paused and
       * positioned `from` tweens are not rendered until the playhead reaches
       * them. Without this the composed hero would paint resolved, then snap to
       * its opening pose once the font wait ends.
       */
      gsap.set(glyphs, { yPercent: OPENING.glyph.fromPercent })

      if (copy) {
        gsap.set(copy, { opacity: 0, y: OPENING.copy.fromY })
      }

      const timeline = gsap.timeline({
        paused: true,
        onUpdate: () => {
          if (timeline.time() > 0) {
            entrancePlayedInDocument = true
          }
        },
        onComplete: clearOpening,
      })

      timeline.to(
        fieldState,
        {
          progress: 1,
          duration: OPENING.field.duration,
          ease: 'none',
          onUpdate: renderOpening,
        },
        0,
      )

      glyphs.forEach((glyph, index) => {
        timeline.to(
          glyph,
          {
            yPercent: 0,
            duration: OPENING.glyph.duration,
            ease: REVEAL_EASE,
          },
          OPENING.glyph.delay + index * OPENING.glyph.stagger,
        )
      })

      if (copy) {
        timeline.to(
          copy,
          {
            opacity: 1,
            y: 0,
            duration: OPENING.copy.duration,
            ease: REVEAL_EASE,
          },
          OPENING.copy.delay,
        )
      }

      const start = () => {
        if (cancelled) {
          return
        }

        entrancePlayedInDocument = true

        try {
          timeline.play(0)
        } catch (error) {
          /*
           * A deferred start can fail after the font wait, when the opening pose
           * is already painted and no teardown has run. Without this guard the
           * wordmark would stay behind the mask and the copy at zero opacity.
           * Restore the static composition and release the paused timeline.
           */
          settled = true
          cancelPendingFontWait?.()
          timeline.kill()
          resetField()
          console.error(
            '[motion] Hero entrance failed to start. Static composition restored.',
            error,
          )
        }
      }

      let settled = false

      const settle = () => {
        if (settled || cancelled) {
          return
        }

        settled = true
        start()
      }

      const timer = window.setTimeout(settle, FONT_WAIT_MS)
      cancelPendingFontWait = () => {
        settled = true
        window.clearTimeout(timer)
      }

      const fontLoader = document.fonts

      if (!fontLoader || typeof fontLoader.load !== 'function') {
        window.clearTimeout(timer)
        settle()
        return
      }

      Promise.all(REQUIRED_FACES.map((face) => fontLoader.load(face))).then(settle, settle)
    }

    /*
     * A refresh that lands mid-document must not rewind the reader to the top
     * and must not replay a top-of-page entrance. Deep initial scroll therefore
     * counts as an intentional skip and is remembered for the document.
     */
    try {
      if (!entrancePlayedInDocument && window.scrollY <= 1) {
        playEntrance()
      } else {
        entrancePlayedInDocument = true
      }
    } catch (error) {
      /*
       * Partial initialization failure: the scroll trigger may already have
       * written attributes and the opening pose may be painted. Restore the
       * static composition, then rethrow so the motion context reverts every
       * resource it created and reports the failure.
       */
      teardownRef.current?.()
      teardownRef.current = null
      throw error
    }
  }, [])

  useMotionContext(rootRef, setup)

  /*
   * Mirrors the motion context lifecycle: runs when the preference changes and
   * on unmount, after the context has reverted. The context restores GSAP inline
   * styles; this restores the attribute transforms the field writes directly.
   */
  useLayoutEffect(() => {
    return () => {
      teardownRef.current?.()
      teardownRef.current = null
    }
  }, [preference])

  /*
   * Loading under reduced motion is an intentional skip: the resolved
   * composition is the whole experience, and switching to full motion later must
   * not fire an entrance the reader never expected.
   */
  useLayoutEffect(() => {
    if (preference === 'reduced') {
      entrancePlayedInDocument = true
    }
  }, [preference])
}
