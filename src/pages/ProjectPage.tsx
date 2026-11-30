import type { Project } from '../content/projects'
import { ProjectArtwork } from '../components/work/ProjectArtwork'
import { Link } from '../router/Link'
import './pages.css'

/**
 * `/work/:slug` — project detail as a dedicated page.
 *
 * The approved R2 prototype presented this content in a full-screen dialog.
 * Architecture §6 makes it a route, so the composition is kept and the
 * navigation model is not: there is no dialog, no focus trap, and no overlay
 * history. The page has its own URL, its own document title, and real links
 * back to the index in both directions.
 *
 * Content is limited to the reference: title, artwork, discipline, year,
 * status, concept description, and tags. Nothing here claims a client, award,
 * metric, or commercial result.
 */
export function ProjectPage({ project }: { readonly project: Project }) {
  return (
    <article className="project-page" key={project.slug} aria-labelledby="project-title">
      <div className="u-sectiontop">
        <span className="u-micro">
          PROJECT {project.index} / {project.discipline}
        </span>
        <Link className="project-page__back u-micro" href="/work">
          <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
            <path d="M9 5 2 12l7 7M2 12h20" />
          </svg>
          BACK TO INDEX
        </Link>
      </div>

      <figure className="project-page__art" data-route-entrance="">
        <ProjectArtwork slug={project.slug} />
      </figure>

      <div className="project-page__body">
        <div className="project-page__lede">
          <p className="u-micro">{project.status}</p>
          <h1 className="project-page__title" id="project-title">
            {project.title}
          </h1>
        </div>

        <div className="project-page__detail">
          <div className="project-page__text">
            {project.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <dl className="project-page__facts">
            <div>
              <dt className="u-micro">YEAR</dt>
              <dd>{project.year}</dd>
            </div>
            <div>
              <dt className="u-micro">DISCIPLINE</dt>
              <dd>{project.discipline}</dd>
            </div>
            <div>
              <dt className="u-micro">STATUS</dt>
              <dd>{project.status}</dd>
            </div>
          </dl>

          <ul className="project-page__tags">
            {project.tags.map((tag) => (
              <li key={tag} className="u-micro">
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="project-page__foot">
        <Link className="project-page__return u-micro" href="/work">
          <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
            <path d="M9 5 2 12l7 7M2 12h20" />
          </svg>
          BACK TO SELECTED WORK
        </Link>
      </div>
    </article>
  )
}
