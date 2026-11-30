/**
 * Central project model — UNF-007A.
 *
 * One typed record per concept work, shared by the homepage gallery, the
 * `/work` index, and the `/work/:slug` detail routes. Copy, discipline,
 * numbering, and tags come from the approved V4.1-R2 reference. Every entry is
 * a self-initiated concept: no client, commission, award, or result is implied.
 *
 * Project detail pages are routes, not prototype dialogs. The record is the
 * only source of truth for what a detail page can say, so a route can never
 * render content the gallery does not also represent.
 */

export const PROJECT_SLUGS = ['in-motion', 'counterform', 'noise'] as const

export type ProjectSlug = (typeof PROJECT_SLUGS)[number]

export type Project = {
  readonly slug: ProjectSlug
  /** Gallery and print index, matching the reference (`001`). */
  readonly index: string
  readonly title: string
  readonly discipline: string
  readonly year: string
  readonly status: string
  /** Concept description shown on the detail route. */
  readonly body: readonly string[]
  readonly tags: readonly string[]
}

export const PROJECTS: readonly Project[] = [
  {
    slug: 'in-motion',
    index: '001',
    title: 'IN MOTION.',
    discipline: 'DIGITAL CAMPAIGN',
    year: '2026',
    status: 'SELF-INITIATED CONCEPT',
    body: [
      'An original visual campaign exploring movement as a language of expression. Kinetic compositions, bold typography and shifting geometric forms create an experience that refuses to remain static. The campaign is treated as one continuous canvas rather than a sequence of separate frames.',
    ],
    tags: ['KINETIC TYPE', 'CAMPAIGN SYSTEM', 'DIGITAL'],
  },
  {
    slug: 'counterform',
    index: '002',
    title: 'COUNTERFORM.',
    discipline: 'VISUAL IDENTITY',
    year: '2026',
    status: 'SELF-INITIATED CONCEPT',
    body: [
      'A conceptual identity system built on contrast, negative space and the relationship between structure and disruption. A modular grid folds back on itself, producing a language that stays recognizable while its proportions change.',
    ],
    tags: ['IDENTITY', 'NEGATIVE SPACE', 'MODULAR GRID'],
  },
  {
    slug: 'noise',
    index: '003',
    title: 'NOISE.',
    discipline: 'ART DIRECTION',
    year: '2026',
    status: 'SELF-INITIATED CONCEPT',
    body: [
      'A graphic exploration of signal, interference and the visual energy of contemporary digital culture. Dense bars and composed interruption turn raw noise into an editorial surface rather than an effect.',
    ],
    tags: ['ART DIRECTION', 'SIGNAL', 'EDITORIAL'],
  },
]

const PROJECT_BY_SLUG = new Map<string, Project>(
  PROJECTS.map((project) => [project.slug, project]),
)

export function isProjectSlug(value: string): value is ProjectSlug {
  return PROJECT_BY_SLUG.has(value)
}

export function getProject(slug: ProjectSlug): Project {
  const project = PROJECT_BY_SLUG.get(slug)

  if (!project) {
    throw new Error(`[content] No project is registered for the slug "${slug}".`)
  }

  return project
}

/** Human label used by route titles, live announcements, and link names. */
export function projectLabel(project: Project): string {
  return `${project.title} ${project.discipline} / ${project.index}`
}
