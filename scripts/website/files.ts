import { PEOPLE } from './people'
import { PHOTOS } from './photos'
import { PROJECTS } from './projects'

/** every file of the website: name → [file, text for Google, type] */
export const FILES: Record<string, [file: string, alt: string, type: string]> = {
  ...Object.fromEntries(
    Object.entries(PHOTOS).map(([n, alt]) => [n, [`skyline/${n}.jpg`, alt, 'image/jpeg']]),
  ),
  ...Object.fromEntries(
    PEOPLE.filter((p) => p[3]).map(([name, role, , n]) => [
      `up_${n}`,
      [`people/up_${n}.webp`, `${name}, ${role}, Pushpo Homes Ltd.`, 'image/webp'],
    ]),
  ),
  ...Object.fromEntries(
    PROJECTS.map((p) => [
      p.brochure,
      [`brochures/${p.brochure}.pdf`, `Brochure of ${p.title}`, 'application/pdf'],
    ]),
  ),
}
