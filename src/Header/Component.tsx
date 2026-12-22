import { HeaderClient } from './Component.client'
import { getMenuProjects } from './menuProjects'
import { getCachedGlobal } from '@/utilities/getGlobals'
import React from 'react'

export async function Header() {
  const headerData = await getCachedGlobal('header', 1)()

  // Pushpo: no typed project cards → list the published projects automatically
  const typed = (headerData?.projectsMenu?.items?.length ?? 0) > 0
  const projects = typed ? [] : await getMenuProjects()

  return <HeaderClient data={headerData} projects={projects} />
}
