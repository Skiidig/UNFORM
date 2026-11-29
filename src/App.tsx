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
    label: 'Linting',
    value: 'ESLint 10.16.0 · typescript-eslint 8.74.0',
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
      'Scaffold only. Production homepage, motion system, and route tree are not implemented.',
  },
]

function App() {
  useScrollRuntime()

  return (
    <main className="checkpoint">
      <header>
        <p className="checkpoint__eyebrow">UNFORM / Development checkpoint</p>
        <h1 className="checkpoint__title">UNF-002</h1>
        <p className="checkpoint__lede">Project initialization and design specification.</p>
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
