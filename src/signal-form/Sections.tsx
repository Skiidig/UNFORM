import { Brand, SectionLink } from './SectionLink'
import { MotionSetting } from './MotionSetting'

export function Opening() {
  return (
    <section id="opening" className="hero section" aria-labelledby="opening-title" tabIndex={-1}>
      <canvas data-art="hero" aria-hidden="true" />
      <div className="register meta">
        <span>Independent digital art platform<br />Art / type / motion</span>
      </div>
      <div className="word-wrap">
        <h1 id="opening-title" className="word">UNFORM<span className="orange">.</span></h1>
      </div>
      <div className="hero-bottom">
        <div className="hero-copy">
          <h2>FORM IS<br />TEMPORARY.</h2>
          <p className="meta"><span>An ongoing study of form, movement and perception.</span></p>
        </div>
        <SectionLink className="circle" href="#manifesto" aria-label="Explore UNFORM">
          <span aria-hidden="true">↓</span>
        </SectionLink>
      </div>
      <div className="bottomline meta" aria-hidden="true" />
    </section>
  )
}

export function Manifesto() {
  return (
    <section id="manifesto" className="manifesto light section" aria-labelledby="manifesto-title" tabIndex={-1}>
      <div>
        <div className="rule" />
        <div className="register meta"><span>02 / Manifesto</span></div>
      </div>
      <h2 id="manifesto-title" className="statement" data-reveal>
        <span data-reveal-visual>NOTHING</span>
        <span data-reveal-visual>STANDS</span>
        <span data-reveal-visual>STILL.</span>
      </h2>
      <div className="editorial">
        <span className="meta">A study in impermanence<br />UNFORM / Art studies</span>
        <p>Form is a moment, not a destination. We explore the invisible forces that move, reshape and redefine what we see.</p>
      </div>
      <div className="rule manifesto-end" />
    </section>
  )
}

const studies = [
  {
    art: 'signal',
    index: '01',
    name: 'Signal',
    title: <>SIGNAL.</>,
    copy: 'A continuous wave, suspended between order and noise.',
    frame: 'Continuous field',
    method: 'Generative linework',
    caption: 'Move across the field ↗',
  },
  {
    art: 'interference',
    index: '02',
    name: 'Interference',
    title: <>INTER-<br />FERENCE.</>,
    copy: 'Two optical systems meet. Perception creates the third.',
    frame: 'Optical field',
    method: 'Phase interference',
  },
  {
    art: 'flux',
    index: '03',
    name: 'Flux',
    title: <>FLUX.</>,
    copy: 'Invisible currents draw a form that never stays the same.',
    frame: 'Flow field',
    method: 'Procedural curves',
  },
] as const

export function Experiments() {
  return (
    <section id="experiments" className="works light section" aria-labelledby="experiments-title" tabIndex={-1}>
      <div className="rule" />
      <div className="register meta"><span>04 / Experiments</span></div>
      <div className="works-intro" data-reveal>
        <h2 id="experiments-title" className="section-title" data-reveal-visual>ART IN<br />MOTION.</h2>
        <p data-reveal-visual>Three independent systems. Each follows its own rhythm, shaped by time and your presence.</p>
      </div>
      <div className="artlist">
        {studies.map((study) => (
          <article className="art" key={study.art} aria-labelledby={study.art + '-title'}>
            <div className="art-info">
              <span className="meta">Study {study.index} / {study.name}</span>
              <h3 id={study.art + '-title'} aria-label={study.name}>{study.title}</h3>
              <p>{study.copy}</p>
            </div>
            <div className={'art-frame art-frame--' + study.art} data-reveal>
              <canvas data-art={study.art} data-reveal-visual aria-hidden="true" />
              <span className="frame-label meta" data-reveal-visual>{study.index} — {study.frame}</span>
            </div>
            <div className="art-caption meta"><span>{study.method}</span>{'caption' in study && <span>{study.caption}</span>}</div>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Interlude() {
  return (
    <section id="about" className="interlude section" aria-labelledby="about-title" tabIndex={-1}>
      <canvas data-art="interlude" aria-hidden="true" />
      <div className="register meta"><span>05 / Interlude</span></div>
      <h2 id="about-title" className="section-title" data-reveal>
        <span data-reveal-visual>LESS FORM.<br /><span className="orange">MORE FEELING.</span></span>
      </h2>
      <span className="interlude-note meta">Between form and formlessness.</span>
    </section>
  )
}

export function Epilogue() {
  return (
    <section id="end" className="epilogue section" aria-labelledby="end-title">
      <div className="register meta"><span>06 / Epilogue</span></div>
      <h2 id="end-title" className="section-title" data-reveal>
        <span data-reveal-visual>NOTHING<br />IS FINAL.</span>
      </h2>
      <div className="hero-bottom">
        <SectionLink className="circle" href="#opening" aria-label="Back to top">
          <span aria-hidden="true">↑</span>
        </SectionLink>
      </div>
      <footer className="bottomline meta">
        <Brand />
        <span>An independent digital art platform exploring movement as a medium.</span>
        <MotionSetting />
      </footer>
    </section>
  )
}
