import { SelectedWork } from '../components/work/SelectedWork'

/**
 * `/work` — the selected work index as a page.
 *
 * It renders the same approved section as the homepage, with the section title
 * promoted to the page heading because nothing precedes it here. There is no
 * duplicate markup and no second gallery implementation to drift.
 */
export function WorkIndexPage() {
  return <SelectedWork headingLevel="h1" />
}
