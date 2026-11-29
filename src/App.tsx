import './App.css'
import { useScrollRuntime } from './motion/useScrollRuntime'

type CheckpointFact = {
  readonly label: string
  readonly value: string
}

const facts: readonly CheckpointFact[] = [
  {
    label: 'Workspace',
    value: 'D:\\GitHub\\UNFORM · Windows · PowerShell',
  },
  {
    label: 'Runtime',
    value: 'Node.js 26.13.1 · npm 11.20.0',
  },
  {
    label: 'Application',
    value: 'React 19.3.1 · Vite 8.4.0 · TypeScript 5.9.3',
  },
  {
    label: 'Typography',
    value: 'Archivo Black 400 · Archivo 900/800 (+900 italic) · IBM Plex Mono 400 · Arial body',
  },
  {
    label: 'Fonts',
    value: 'Self-hosted WOFF2 in public/fonts/ · SIL OFL 1.1 · no runtime CDN',
  },
  {
    label: 'Palette',
    value: 'Royal Blue #191970 · Nitro Orange #FB5607 · Whiteout #E9ECEF',
  },
  {
    label: 'Documentation',
    value: 'docs/DESIGN.md · docs/MOTION.md · docs/ARCHITECTURE.md',
  },
  {
    label: 'Scope',
    value:
      'Visual foundation only. Production sections, hero, navigation, and routes are not implemented.',
  },
]

function App() {
  useScrollRuntime()

  return (
    <main className="checkpoint">
      <header>
        <p className="checkpoint__eyebrow">UNFORM / Development checkpoint</p>
        <h1 className="checkpoint__title">UNF-004B</h1>
        <p className="checkpoint__lede">Production visual foundation and design system.</p>
      </header>

      <section className="checkpoint__section" aria-labelledby="status-heading">
        <h2 id="status-heading">Verified status</h2>
        <dl className="checkpoint__list">
          {facts.map((fact) => (
            <div className="checkpoint__row" key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <footer className="checkpoint__footer">
        This screen verifies the scaffold only. It is not the production homepage.
      </footer>
    </main>
  )
}

export default App
