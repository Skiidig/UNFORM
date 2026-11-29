import { useCallback, useEffect, useState } from 'react'
import { ScrollTrigger } from '../../src/motion/gsap'
import { getMotionPreference } from '../../src/motion/motionPreferences'
import { getScrollRuntime } from '../../src/motion/scrollRuntime'
import { scrollToTarget } from '../../src/motion/scrollToTarget'
import { useMotionPreference } from '../../src/motion/useMotionPreference'
import { useScrollRuntime } from '../../src/motion/useScrollRuntime'
import {
  getActualBrowserReduced,
  getSimulatedListenerCount,
  getSimulatedReduced,
  setSimulatedReduced,
} from './preferenceSimulation'
import { instrumentation, type InstrumentationSnapshot } from './instrumentation'
import {
  FailingProbe,
  IsolationProbe,
  RevealProbe,
  ScrollProbe,
} from './MotionProbes'

type CheckStatus = 'PASS' | 'FAIL' | 'NOT RUN'

type CheckResult = {
  readonly id: string
  readonly label: string
  readonly status: CheckStatus
  readonly detail: string
}

type LiveState = InstrumentationSnapshot & {
  readonly effectivePreference: string
  readonly simulatedReduced: boolean
  readonly actualBrowserReduced: boolean
  readonly simulationListeners: number
  readonly runtimeAvailable: boolean
  readonly htmlClasses: string
  readonly scrollY: number
  readonly scrollProgress: string
  readonly scrollTriggers: number
  readonly scrollX: number | null
  readonly revealText: string
  readonly revealTransform: string
  readonly isolationATriggers: number
  readonly isolationBTriggers: number
  readonly isolationAX: number | null
  readonly isolationBX: number | null
  readonly failureTriggers: number
  readonly failureTransform: string | null
  readonly failureColor: string | null
}

type FrameResult = {
  readonly width: number
  readonly overflow: boolean
  readonly staticContent: boolean
  readonly buttons: number
  readonly error: string | null
}

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

function triggerCount(marker: string): number {
  return ScrollTrigger.getAll().filter((trigger) => {
    const element = trigger.trigger
    return (
      element instanceof HTMLElement &&
      element.dataset.harnessProbe === marker
    )
  }).length
}

function transformX(element: Element | null): number | null {
  if (!(element instanceof HTMLElement)) {
    return null
  }

  const transform = getComputedStyle(element).transform

  if (transform === 'none') {
    return 0
  }

  return Math.round(new DOMMatrixReadOnly(transform).m41 * 100) / 100
}

function captureLive(): LiveState {
  const snapshot = instrumentation.snapshot()
  const scrollProbe = document.querySelector('[data-harness-probe="scroll-scrub"]')
  const failTarget = document.querySelector<HTMLElement>('.fail-target')

  return {
    ...snapshot,
    effectivePreference: getMotionPreference(),
    simulatedReduced: getSimulatedReduced(),
    actualBrowserReduced: getActualBrowserReduced(),
    simulationListeners: getSimulatedListenerCount(),
    runtimeAvailable: getScrollRuntime() !== null,
    htmlClasses: document.documentElement.className,
    scrollY: Math.round(window.scrollY),
    scrollProgress:
      scrollProbe instanceof HTMLElement
        ? (scrollProbe.dataset.progress ?? '0.000')
        : 'n/a',
    scrollTriggers: triggerCount('scroll-scrub'),
    scrollX: transformX(document.querySelector('.scroll-block')),
    revealText: document.querySelector('.reveal-line')?.textContent ?? 'absent',
    revealTransform: (() => {
      const line = document.querySelector<HTMLElement>('.reveal-line')
      return line ? getComputedStyle(line).transform : 'absent'
    })(),
    isolationATriggers: triggerCount('isolation-a'),
    isolationBTriggers: triggerCount('isolation-b'),
    isolationAX: transformX(document.querySelector('[data-harness-probe="isolation-a"] .isolation-target')),
    isolationBX: transformX(document.querySelector('[data-harness-probe="isolation-b"] .isolation-target')),
    failureTriggers: triggerCount('failure'),
    failureTransform: failTarget ? getComputedStyle(failTarget).transform : null,
    failureColor: failTarget ? getComputedStyle(failTarget).color : null,
  }
}

function ShellHost() {
  useScrollRuntime()
  return null
}

function describe(state: LiveState): string {
  return [
    `preference=${state.effectivePreference}`,
    `simulated=${String(state.simulatedReduced)}`,
    `lenisLive=${String(state.lenisLive)}`,
    `tickers=${String(state.tickerOwnedActive)}`,
    `scrollTriggers=${String(triggerCount('scroll-scrub'))}`,
    `classes="${state.htmlClasses}"`,
    `scrollY=${String(state.scrollY)}`,
  ].join(' ')
}

export function MotionHarness() {
  useMotionPreference()

  const [shellMounted, setShellMounted] = useState(true)
  const [revealMounted, setRevealMounted] = useState(true)
  const [scrollMounted, setScrollMounted] = useState(true)
  const [isolationAMounted, setIsolationAMounted] = useState(true)
  const [isolationBMounted, setIsolationBMounted] = useState(true)
  const [failureMounted, setFailureMounted] = useState(false)
  const [revealRevision, setRevealRevision] = useState(0)
  const [counter, setCounter] = useState(0)
  const [running, setRunning] = useState(false)
  const [results, setResults] = useState<CheckResult[]>([])
  const [live, setLive] = useState<LiveState>(() => captureLive())

  useEffect(() => {
    const id = window.setInterval(() => {
      setLive(captureLive())
    }, 800)

    return () => {
      window.clearInterval(id)
    }
  }, [])

  const addResult = useCallback(
    (label: string, condition: boolean, detail: string) => {
      setResults((previous) => [
        {
          id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
          label,
          status: condition ? 'PASS' : 'FAIL',
          detail,
        },
        ...previous,
      ])
    },
    [],
  )

  const addNotRun = useCallback((label: string, detail: string) => {
    setResults((previous) => [
      {
        id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        label,
        status: 'NOT RUN',
        detail,
      },
      ...previous,
    ])
  }, [])

  const ensureFullMotion = useCallback(async () => {
    if (getMotionPreference() !== 'full') {
      setSimulatedReduced(false)
      await wait(700)
    }
  }, [])

  const run = useCallback(
    async (task: () => Promise<void>) => {
      if (running) {
        return
      }

      setRunning(true)

      try {
        await task()
      } catch (error) {
        addResult(
          'Unexpected harness error',
          false,
          error instanceof Error ? error.message : String(error),
        )
      } finally {
        setRunning(false)
      }
    },
    [addResult, running],
  )

  const checkStrictMode = useCallback(async () => {
    await ensureFullMotion()
    setShellMounted(true)
    setScrollMounted(true)
    await wait(800)
    const state = captureLive()

    addResult(
      'StrictMode: one live Lenis instance',
      state.lenisLive === 1,
      `lenisLive=${String(state.lenisLive)}, destroyed=${String(state.lenisDestroyed)}`,
    )
    addResult(
      'StrictMode: one runtime ticker callback',
      state.tickerOwnedActive === 1,
      `runtimeOwned=${String(state.tickerOwnedActive)}, totalTickerListeners=${String(state.tickerTotalListeners)} (includes library internals)`,
    )
    addResult(
      'StrictMode: section trigger count',
      state.isolationATriggers <= 1 &&
        state.isolationBTriggers <= 1 &&
        state.failureTriggers === 0 &&
        triggerCount('scroll-scrub') === 1,
      `scroll=${String(triggerCount('scroll-scrub'))}, isolationA=${String(state.isolationATriggers)}, isolationB=${String(state.isolationBTriggers)}, failure=${String(state.failureTriggers)}`,
    )
    addResult(
      'StrictMode: one preference subscription',
      state.simulationListeners === 1,
      `simulatedMediaQuery listeners=${String(state.simulationListeners)}`,
    )
  }, [addResult, ensureFullMotion])

  const checkLifecycle = useCallback(async () => {
    await ensureFullMotion()
    setScrollMounted(true)
    setShellMounted(true)
    await wait(700)

    const cycles: string[] = []
    let passed = true

    for (let index = 1; index <= 5; index += 1) {
      setShellMounted(false)
      await wait(350)
      const off = captureLive()
      setShellMounted(true)
      await wait(650)
      const on = captureLive()

      const cycleOk =
        off.lenisLive === 0 &&
        off.tickerOwnedActive === 0 &&
        on.lenisLive === 1 &&
        on.tickerOwnedActive === 1 &&
        triggerCount('scroll-scrub') === 1

      cycles.push(
        `#${index} off(${String(off.lenisLive)}/${String(off.tickerOwnedActive)}) on(${String(on.lenisLive)}/${String(on.tickerOwnedActive)}) triggers=${String(triggerCount('scroll-scrub'))}`,
      )

      if (!cycleOk) {
        passed = false
      }
    }

    addResult('Lifecycle: five runtime mount/unmount cycles', passed, cycles.join('; '))
  }, [addResult, ensureFullMotion])

  const checkPreference = useCallback(async () => {
    await ensureFullMotion()
    setShellMounted(true)
    setScrollMounted(true)
    const scrollProbe = document.querySelector('[data-harness-probe="scroll-scrub"]')

    if (scrollProbe instanceof HTMLElement) {
      const top = scrollProbe.getBoundingClientRect().top + window.scrollY
      window.scrollTo({ top: top + 300, behavior: 'instant' })
      await wait(1200)
    }

    const base = captureLive()
    const cycles: string[] = []
    let passed = true

    for (let index = 1; index <= 5; index += 1) {
      setSimulatedReduced(true)
      await wait(650)
      const reduced = captureLive()
      setSimulatedReduced(false)
      await wait(950)
      const full = captureLive()

      const reducedOk =
        reduced.effectivePreference === 'reduced' &&
        reduced.lenisLive === 0 &&
        reduced.tickerOwnedActive === 0 &&
        reduced.isolationATriggers === 0 &&
        reduced.isolationBTriggers === 0 &&
        reduced.scrollTriggers === 0 &&
        !reduced.htmlClasses.includes('lenis') &&
        Math.abs(reduced.scrollY - base.scrollY) <= 2

      const fullOk =
        full.effectivePreference === 'full' &&
        full.lenisLive === 1 &&
        full.tickerOwnedActive === 1 &&
        full.scrollTriggers === 1 &&
        full.htmlClasses.includes('lenis') &&
        Math.abs(full.scrollY - base.scrollY) <= 2

      cycles.push(
        `#${index} reduced(lenis=${String(reduced.lenisLive)},ticker=${String(reduced.tickerOwnedActive)},triggers=${String(reduced.scrollTriggers)},scrollY=${String(reduced.scrollY)}) full(lenis=${String(full.lenisLive)},ticker=${String(full.tickerOwnedActive)},triggers=${String(full.scrollTriggers)},scrollY=${String(full.scrollY)})`,
      )

      if (!reducedOk || !fullOk) {
        passed = false
      }
    }

    addResult(
      'Preference: five full/reduced/full cycles',
      passed,
      `baseScrollY=${String(base.scrollY)}; ${cycles.join('; ')}`,
    )
  }, [addResult, ensureFullMotion])

  const checkScroll = useCallback(async () => {
    await ensureFullMotion()
    setShellMounted(true)
    setScrollMounted(true)
    await wait(700)

    // Result rows above the probe change document height. Refresh boundaries
    // explicitly before measuring, exactly as a route or content change should.
    getScrollRuntime()?.refresh()
    await wait(600)

    const probe = document.querySelector('[data-harness-probe="scroll-scrub"]')

    if (!(probe instanceof HTMLElement)) {
      addResult('Scroll: probe mounted', false, 'Scroll probe not found')
      return
    }

    const probeTop = probe.getBoundingClientRect().top + window.scrollY
    const samples: Array<{ label: string; progress: string; x: number | null; scrollY: number }> = []

    for (const [label, offset] of [
      ['0', 0],
      ['250', 250],
      ['500', 500],
      ['0', 0],
    ] as const) {
      window.scrollTo({ top: probeTop + offset, behavior: 'instant' })
      await wait(1300)
      const x = transformX(document.querySelector('.scroll-block'))
      const progress = probe.dataset.progress ?? '0.000'
      samples.push({ label, progress, x, scrollY: Math.round(window.scrollY) })
    }

    const [start, middle, late, back] = samples

    const passed =
      start !== undefined &&
      middle !== undefined &&
      late !== undefined &&
      back !== undefined &&
      Number(start.progress) <= 0.01 &&
      Math.abs(Number(middle.progress) - 0.385) < 0.03 &&
      Math.abs(Number(late.progress) - 0.769) < 0.03 &&
      Number(back.progress) <= 0.01 &&
      start.x !== null &&
      middle.x !== null &&
      late.x !== null &&
      back.x !== null &&
      start.x <= 1 &&
      middle.x > start.x &&
      late.x > middle.x &&
      back.x <= 1

    addResult(
      'Scroll: forward and reverse scrub mapping',
      passed,
      samples
        .map((sample) => `offset=${sample.label} progress=${sample.progress} x=${String(sample.x)}`)
        .join('; '),
    )
  }, [addResult, ensureFullMotion])

  const checkIsolation = useCallback(async () => {
    await ensureFullMotion()
    setShellMounted(true)
    setIsolationAMounted(true)
    setIsolationBMounted(true)
    await wait(800)

    const both = captureLive()
    const bothOk =
      both.isolationATriggers === 1 &&
      both.isolationBTriggers === 1 &&
      both.isolationAX !== null &&
      both.isolationBX !== null &&
      both.isolationAX !== both.isolationBX

    addResult(
      'Isolation: two contexts with repeated local class',
      bothOk,
      `triggersA=${String(both.isolationATriggers)} triggersB=${String(both.isolationBTriggers)} xA=${String(both.isolationAX)} xB=${String(both.isolationBX)}`,
    )

    setIsolationAMounted(false)
    await wait(600)
    const after = captureLive()

    addResult(
      'Isolation: unmounting A preserves B',
      after.isolationATriggers === 0 &&
        after.isolationBTriggers === 1 &&
        after.isolationAX === null &&
        after.isolationBX !== null,
      `triggersA=${String(after.isolationATriggers)} triggersB=${String(after.isolationBTriggers)} xA=${String(after.isolationAX)} xB=${String(after.isolationBX)}`,
    )

    setIsolationAMounted(true)
    await wait(600)
  }, [addResult, ensureFullMotion])

  const checkSectionFailure = useCallback(async () => {
    await ensureFullMotion()
    setShellMounted(true)
    setFailureMounted(true)
    await wait(800)
    const state = captureLive()

    addResult(
      'Section failure: owned resources and styles reverted',
      state.failureTriggers === 0 &&
        state.failureTransform === 'none' &&
        state.failureColor === 'rgb(2, 3, 4)',
      `failureTriggers=${String(state.failureTriggers)} transform=${String(state.failureTransform)} color=${String(state.failureColor)}`,
    )
    addResult(
      'Section failure: healthy runtime and context survive',
      state.lenisLive === 1 && triggerCount('scroll-scrub') === 1,
      `lenisLive=${String(state.lenisLive)} scrollTriggers=${String(triggerCount('scroll-scrub'))}`,
    )

    setFailureMounted(false)
  }, [addResult, ensureFullMotion])

  const checkRuntimeFailure = useCallback(async () => {
    await ensureFullMotion()
    setScrollMounted(true)
    setShellMounted(false)
    await wait(450)

    instrumentation.failNextRuntimeInit(2)
    setShellMounted(true)
    await wait(900)
    const failed = captureLive()

    addResult(
      'Runtime failure: no runtime resources remain',
      failed.lenisLive === 0 &&
        failed.tickerOwnedActive === 0 &&
        failed.runtimeAvailable === false &&
        !failed.htmlClasses.includes('lenis'),
      `${describe(failed)} runtimeAvailable=${String(failed.runtimeAvailable)}`,
    )
    addResult(
      'Runtime failure: section context stays functional',
      triggerCount('scroll-scrub') === 1,
      `scrollTriggers=${String(triggerCount('scroll-scrub'))}`,
    )

    const beforeScroll = Math.round(window.scrollY)
    const scrolled = scrollToTarget(300)
    await wait(300)
    const afterScroll = Math.round(window.scrollY)

    addResult(
      'Runtime failure: native scroll fallback works',
      scrolled && Math.abs(afterScroll - beforeScroll) > 10,
      `scrollToTarget=${String(scrolled)} scrollY ${String(beforeScroll)} -> ${String(afterScroll)}`,
    )

    setShellMounted(false)
    await wait(350)
    setShellMounted(true)
    await wait(800)
    const recovered = captureLive()

    addResult(
      'Runtime failure: recovery after remount',
      recovered.lenisLive === 1 && recovered.tickerOwnedActive === 1,
      `lenisLive=${String(recovered.lenisLive)} ticker=${String(recovered.tickerOwnedActive)}`,
    )

    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [addResult, ensureFullMotion])

  const checkNativeScroll = useCallback(async () => {
    setSimulatedReduced(true)
    await wait(650)

    const reduced = captureLive()
    const returned = scrollToTarget('#harness-bottom', { offset: 0 })
    await wait(200)
    const after = captureLive()
    const invalid = scrollToTarget('#harness-missing-target')

    addResult(
      'Reduced motion: immediate native scrolling',
      reduced.effectivePreference === 'reduced' &&
        reduced.lenisLive === 0 &&
        returned &&
        after.scrollY > 100,
      `preference=${reduced.effectivePreference} lenisLive=${String(reduced.lenisLive)} scrollToTarget=${String(returned)} scrollY=${String(after.scrollY)}`,
    )
    addResult(
      'Scroll helper: missing target returns false',
      invalid === false,
      `scrollToTarget('#harness-missing-target')=${String(invalid)}`,
    )

    setSimulatedReduced(false)
    await wait(800)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [addResult])

  const checkResponsive = useCallback(async () => {
    const widths = [1440, 768, 390, 320]
    const measured: FrameResult[] = []

    for (const width of widths) {
      const result = await new Promise<FrameResult>((resolve) => {
        const wrapper = document.createElement('div')
        wrapper.style.cssText =
          'position:fixed;left:-20000px;top:0;visibility:hidden;pointer-events:none;'
        const frame = document.createElement('iframe')
        frame.width = String(width)
        frame.height = '900'
        frame.title = `Harness viewport ${String(width)}`

        let settled = false

        const finish = (value: FrameResult) => {
          if (settled) {
            return
          }

          settled = true
          window.clearTimeout(timeoutId)
          wrapper.remove()
          resolve(value)
        }

        const timeoutId = window.setTimeout(() => {
          finish({
            width,
            overflow: false,
            staticContent: false,
            buttons: 0,
            error: 'iframe load timeout',
          })
        }, 9000)

        frame.addEventListener(
          'load',
          () => {
            window.setTimeout(() => {
              const doc = frame.contentDocument

              if (!doc) {
                finish({
                  width,
                  overflow: false,
                  staticContent: false,
                  buttons: 0,
                  error: 'no contentDocument',
                })
                return
              }

              const text = doc.body.textContent ?? ''
              finish({
                width,
                overflow:
                  doc.documentElement.scrollWidth >
                  doc.documentElement.clientWidth + 1,
                staticContent:
                  text.includes('FORM MOVES') &&
                  text.includes('Scroll-linked scrub'),
                buttons: doc.querySelectorAll('button').length,
                error: null,
              })
            }, 900)
          },
          { once: true },
        )

        frame.src = `/motion-dev.html?reduced=1&embed=${String(width)}`
        wrapper.appendChild(frame)
        document.body.appendChild(wrapper)
      })

      measured.push(result)
    }

    addResult(
      'Responsive iframes: no horizontal overflow',
      measured.every((entry) => entry.error === null && !entry.overflow),
      measured
        .map(
          (entry) =>
            `${String(entry.width)}px overflow=${String(entry.overflow)} buttons=${String(entry.buttons)}${entry.error ? ` error=${entry.error}` : ''}`,
        )
        .join('; '),
    )
    addResult(
      'Responsive iframes: static content visible in reduced mode',
      measured.every((entry) => entry.staticContent),
      measured
        .map((entry) => `${String(entry.width)}px=${String(entry.staticContent)}`)
        .join('; '),
    )

    const firstButton = document.querySelector<HTMLButtonElement>('button')
    firstButton?.focus()
    const focusStyle = firstButton ? getComputedStyle(firstButton) : null

    addNotRun(
      'Keyboard focus visibility',
      `Not automated: programmatic focus reports outline=${focusStyle?.outlineStyle ?? 'n/a'} ${focusStyle?.outlineWidth ?? 'n/a'} because :focus-visible needs real keyboard modality. Tab traversal was verified with real key input during UNF-003V (3px Royal Blue outline, 2px offset).`,
    )
    addNotRun(
      'Keyboard interaction and scrolling',
      'Not automated by this harness. Enter/Space activation and PageDown/End document scrolling were verified with real keyboard input during UNF-003V. Repeat in a real browser session for any new control.',
    )
  }, [addNotRun, addResult])

  const runSuite = useCallback(async () => {
    await checkStrictMode()
    await checkLifecycle()
    await checkPreference()
    await checkScroll()
    await checkIsolation()
    await checkSectionFailure()
    await checkRuntimeFailure()
    await checkNativeScroll()
    await checkResponsive()
  }, [
    checkIsolation,
    checkLifecycle,
    checkNativeScroll,
    checkPreference,
    checkResponsive,
    checkRuntimeFailure,
    checkScroll,
    checkSectionFailure,
    checkStrictMode,
  ])

  return (
    <div className="harness">
      <header className="harness__header">
        <p className="harness__eyebrow">UNFORM / Internal engineering tool</p>
        <h1>Motion harness</h1>
        <p className="harness__intro">
          Development-only. Exercises the production motion modules. Not a
          product page, not a design reference.
        </p>
      </header>

      <section className="harness__panel" aria-labelledby="status-heading">
        <h2 id="status-heading">Runtime status</h2>
        <dl className="status-grid">
          <div>
            <dt>Actual OS preference</dt>
            <dd>{live.actualBrowserReduced ? 'reduced' : 'full'}</dd>
          </div>
          <div>
            <dt>Effective harness preference</dt>
            <dd>
              {live.effectivePreference} <span className="tag">simulated</span>
            </dd>
          </div>
          <div>
            <dt>Scroll runtime</dt>
            <dd>{live.runtimeAvailable ? 'active' : 'native only'}</dd>
          </div>
          <div>
            <dt>Document scroll</dt>
            <dd>{String(live.scrollY)} px</dd>
          </div>
          <div>
            <dt>Lenis scroll</dt>
            <dd>
              {live.lenisScroll === null
                ? 'no instance'
                : `${live.lenisScroll.toFixed(2)} px / limit ${String(live.lenisLimit)}`}
            </dd>
          </div>
          <div>
            <dt>Live Lenis instances</dt>
            <dd>
              {String(live.lenisLive)} live / {String(live.lenisDestroyed)} destroyed
            </dd>
          </div>
          <div>
            <dt>Runtime ticker callbacks</dt>
            <dd>
              {String(live.tickerOwnedActive)} owned / {String(live.tickerTotalListeners)} total
              listeners (library internals included)
            </dd>
          </div>
          <div>
            <dt>Lenis scroll subscriptions</dt>
            <dd>
              {String(live.scrollSubscriptionsAdded)} added /{' '}
              {String(live.scrollSubscriptionsRemoved)} removed
            </dd>
          </div>
          <div>
            <dt>ScrollTriggers</dt>
            <dd>
              all={String(ScrollTrigger.getAll().length)} scrub=
              {String(triggerCount('scroll-scrub'))} isolation=
              {String(triggerCount('isolation-a'))}/
              {String(triggerCount('isolation-b'))} failure=
              {String(triggerCount('failure'))}
            </dd>
          </div>
          <div>
            <dt>Scrub progress / x</dt>
            <dd>
              {live.scrollProgress} / {String(live.scrollX)}
            </dd>
          </div>
          <div>
            <dt>Preference subscriptions</dt>
            <dd>{String(live.simulationListeners)} media-query listener</dd>
          </div>
          <div>
            <dt>Document classes</dt>
            <dd>{live.htmlClasses || '(none)'}</dd>
          </div>
          <div>
            <dt>Lag smoothing calls</dt>
            <dd>{String(live.lagCalls.length)} total</dd>
          </div>
          <div>
            <dt>ScrollTrigger refreshes</dt>
            <dd>{String(live.refreshEvents)}</dd>
          </div>
        </dl>
        <p className="harness__note">
          Preference is simulated by intercepting only the reduced-motion media
          query before the shared store initializes. Other media queries use the
          browser implementation.
        </p>
      </section>

      <section className="harness__panel" aria-labelledby="controls-heading">
        <h2 id="controls-heading">Controls</h2>

        <div className="control-group" role="group" aria-label="Motion mode">
          <h3>Motion mode</h3>
          <div className="button-row">
            <button
              type="button"
              aria-pressed={!live.simulatedReduced}
              onClick={() => {
                setSimulatedReduced(false)
              }}
            >
              Simulate full motion
            </button>
            <button
              type="button"
              aria-pressed={live.simulatedReduced}
              onClick={() => {
                setSimulatedReduced(true)
              }}
            >
              Simulate reduced motion
            </button>
          </div>
        </div>

        <div className="control-group" role="group" aria-label="Runtime and probes">
          <h3>Runtime and probes</h3>
          <div className="button-row">
            <button
              type="button"
              aria-pressed={shellMounted}
              onClick={() => {
                setShellMounted((value) => !value)
              }}
            >
              {shellMounted ? 'Unmount runtime shell' : 'Mount runtime shell'}
            </button>
            <button
              type="button"
              aria-pressed={revealMounted}
              onClick={() => {
                setRevealMounted((value) => !value)
              }}
            >
              {revealMounted ? 'Unmount probe A' : 'Mount probe A'}
            </button>
            <button
              type="button"
              aria-pressed={scrollMounted}
              onClick={() => {
                setScrollMounted((value) => !value)
              }}
            >
              {scrollMounted ? 'Unmount probe B' : 'Mount probe B'}
            </button>
            <button
              type="button"
              aria-pressed={isolationAMounted}
              onClick={() => {
                setIsolationAMounted((value) => !value)
              }}
            >
              {isolationAMounted ? 'Unmount probe C-A' : 'Mount probe C-A'}
            </button>
            <button
              type="button"
              aria-pressed={isolationBMounted}
              onClick={() => {
                setIsolationBMounted((value) => !value)
              }}
            >
              {isolationBMounted ? 'Unmount probe C-B' : 'Mount probe C-B'}
            </button>
            <button
              type="button"
              aria-pressed={failureMounted}
              onClick={() => {
                setFailureMounted((value) => !value)
              }}
            >
              {failureMounted ? 'Unmount failure probe' : 'Mount failure probe'}
            </button>
            <button
              type="button"
              onClick={() => {
                setRevealRevision((value) => value + 1)
              }}
            >
              Replay probe A
            </button>
            <button
              type="button"
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'instant' })
              }}
            >
              Reset scroll to top
            </button>
          </div>
        </div>

        <div className="control-group" role="group" aria-label="Verification checks">
          <h3>Verification checks</h3>
          <div className="button-row">
            <button
              type="button"
              disabled={running}
              onClick={() => {
                void run(checkStrictMode)
              }}
            >
              Check StrictMode
            </button>
            <button
              type="button"
              disabled={running}
              onClick={() => {
                void run(checkLifecycle)
              }}
            >
              Check lifecycle
            </button>
            <button
              type="button"
              disabled={running}
              onClick={() => {
                void run(checkPreference)
              }}
            >
              Check preference transitions
            </button>
            <button
              type="button"
              disabled={running}
              onClick={() => {
                void run(checkScroll)
              }}
            >
              Check scroll mapping
            </button>
            <button
              type="button"
              disabled={running}
              onClick={() => {
                void run(checkIsolation)
              }}
            >
              Check context isolation
            </button>
            <button
              type="button"
              disabled={running}
              onClick={() => {
                void run(checkSectionFailure)
              }}
            >
              Check section failure
            </button>
            <button
              type="button"
              disabled={running}
              onClick={() => {
                void run(checkRuntimeFailure)
              }}
            >
              Check runtime failure
            </button>
            <button
              type="button"
              disabled={running}
              onClick={() => {
                void run(checkNativeScroll)
              }}
            >
              Check native fallback
            </button>
            <button
              type="button"
              disabled={running}
              onClick={() => {
                void run(checkResponsive)
              }}
            >
              Check responsive iframes
            </button>
            <button
              type="button"
              disabled={running}
              onClick={() => {
                void run(runSuite)
              }}
            >
              Run all checks
            </button>
          </div>
          <p className="harness__note">
            Failure checks inject errors from harness-owned instrumentation.
            Those console errors are expected during those checks.
          </p>
        </div>

        <div className="control-group" role="group" aria-label="Functional control">
          <h3>Functional control</h3>
          <button
            id="harness-counter"
            type="button"
            onClick={() => {
              setCounter((value) => value + 1)
            }}
          >
            Increment counter
          </button>
          <p aria-live="polite">Counter: {String(counter)}</p>
        </div>
      </section>

      <section className="harness__panel" aria-labelledby="results-heading">
        <h2 id="results-heading">Results</h2>
        {results.length === 0 ? (
          <p className="harness__note">No checks run yet.</p>
        ) : (
          <ol className="results">
            {results.map((result) => (
              <li key={result.id} className={`result result--${result.status.replace(' ', '-').toLowerCase()}`}>
                <span className="result__status">{result.status}</span>
                <span className="result__label">{result.label}</span>
                <span className="result__detail">{result.detail}</span>
              </li>
            ))}
          </ol>
        )}
      </section>

      <section className="harness__panel" aria-labelledby="probes-heading">
        <h2 id="probes-heading">Probes</h2>
        <div className="probe-grid">
          {shellMounted ? <ShellHost /> : null}
          {revealMounted ? <RevealProbe revision={revealRevision} /> : null}
          {isolationAMounted ? <IsolationProbe id="a" offset={100} /> : null}
          {isolationBMounted ? <IsolationProbe id="b" offset={40} /> : null}
          {failureMounted ? <FailingProbe /> : null}
        </div>
      </section>

      <section className="harness__panel" aria-labelledby="scroll-probe-heading">
        <h2 id="scroll-probe-heading">Scroll probe</h2>
        {scrollMounted ? <ScrollProbe /> : <p className="harness__note">Probe B unmounted.</p>}
      </section>

      <div className="harness__tail">
        <div style={{ height: '1200px' }} aria-hidden="true" />
        <p id="harness-bottom">Harness bottom marker</p>
      </div>

      <footer className="harness__footer">
        <p>
          Local URL: <code>/motion-dev.html</code>. Initial reduced mode:{' '}
          <code>/motion-dev.html?reduced=1</code>.
        </p>
        <p>
          Development-only entry. It is not part of the production build or the
          production app.
        </p>
      </footer>
    </div>
  )
}
