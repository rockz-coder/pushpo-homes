'use client'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useCallback, useEffect, useState } from 'react'

import type { Header } from '@/payload-types'

import { PushpoLogo } from '@/components/PushpoLogo'
import { linkHref, telHref } from '@/utilities/linkHref'
import { cn } from '@/utilities/ui'
import { HeaderNav } from './Nav'
import type { MenuProject } from './menuProjects'
import { ProjectsMenu } from './ProjectsMenu'
import { MobileMenu } from './MobileMenu'
import { ArrowIcon, MailIcon, MenuIcon, PhoneIcon, WhatsAppIcon } from './icons'

interface HeaderClientProps {
  /** Pushpo: published projects, used when no cards are typed in the admin */
  projects?: MenuProject[]
  data: Header
}

/**
 * Goldeneye header (design: project-sources Header.dc.html).
 * Dark top bar (offer + contact + language) and the main bar (logo, menu, button).
 * When a page sets the header theme to "dark" (for example a full-image hero),
 * the main bar becomes transparent with white text ("overlay" look in the design).
 */
export const HeaderClient: React.FC<HeaderClientProps> = ({ data, projects }) => {
  /* Storing the value in a useState to avoid hydration errors */
  const [theme, setTheme] = useState<string | null>(null)
  const { headerTheme, setHeaderTheme } = useHeaderTheme()
  const pathname = usePathname()
  // The menus remember the page they were opened on, so they close by themselves
  // when the visitor goes to another page.
  const [projectsOpenOn, setProjectsOpenOn] = useState<string | null>(null)
  const [menuOpenOn, setMenuOpenOn] = useState<string | null>(null)
  const projectsOpen = projectsOpenOn === pathname
  const menuOpen = menuOpenOn === pathname
  const closeMenu = useCallback(() => setMenuOpenOn(null), [])

  useEffect(() => {
    setHeaderTheme(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  useEffect(() => {
    // Copied into state after mount (template pattern) to avoid hydration errors.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (headerTheme !== theme) setTheme(headerTheme ?? null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [headerTheme])

  // Close the Projects panel with the Escape key
  useEffect(() => {
    if (!projectsOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setProjectsOpenOn(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [projectsOpen])

  const overlay = theme === 'dark'
  const topBar = data?.topBar
  const contact = data?.contact
  const cta = data?.cta
  const whatsappHref = contact?.whatsapp
    ? `https://wa.me/${contact.whatsapp.replace(/\D/g, '')}`
    : ''

  return (
    <header
      className={cn(
        'ge-header relative z-60 w-full font-body',
        overlay ? 'text-white' : 'text-ge-ink',
      )}
      {...(theme ? { 'data-theme': theme } : {})}
    >
      {/* ---------- Top bar ---------- */}
      {topBar?.enabled !== false && (
        <div className="bg-ge-navy text-[13px] text-[#e2eee9]">
          <div className="ge-wrap flex items-center justify-between gap-4 py-[9px]">
            <p className="m-0 flex min-w-0 items-center gap-2.5">
              {topBar?.offerBadge && (
                <span className="inline-flex shrink-0 rounded-full bg-ge-cta px-2 py-0.5 text-[11px] font-bold tracking-[.06em] text-white">
                  {topBar.offerBadge}
                </span>
              )}
              {topBar?.offerText && <span className="truncate">{topBar.offerText}</span>}
              {topBar?.offerLinkLabel && topBar?.offerLinkUrl && (
                <Link
                  className="hidden whitespace-nowrap font-semibold text-ge-gold-soft underline min-[861px]:inline"
                  href={topBar.offerLinkUrl}
                >
                  {topBar.offerLinkLabel}
                </Link>
              )}
            </p>
            <div className="hidden items-center gap-[22px] whitespace-nowrap min-[861px]:flex">
              {contact?.phone && (
                <a
                  className="inline-flex items-center gap-[7px] no-underline"
                  href={telHref(contact.phone)}
                >
                  <PhoneIcon />
                  {contact.phone}
                </a>
              )}
              {contact?.email && (
                <a
                  className="inline-flex items-center gap-[7px] no-underline"
                  href={`mailto:${contact.email}`}
                >
                  <MailIcon />
                  {contact.email}
                </a>
              )}
              {whatsappHref && (
                <a
                  className="inline-flex items-center gap-[7px] text-[#8FD9AE] no-underline"
                  href={whatsappHref}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <WhatsAppIcon />
                  WhatsApp
                </a>
              )}
              {/* Language switch: the Bangla front end is built later, so বাংলা is disabled for now. */}
              <div
                aria-label="Language"
                className="inline-flex rounded-full border border-[rgba(226,238,233,.3)] p-0.5"
                role="group"
              >
                <button
                  aria-pressed="true"
                  className="rounded-full bg-[#e2eee9] px-2.5 py-0.5 text-xs font-bold text-ge-ink"
                  type="button"
                >
                  EN
                </button>
                <button
                  aria-pressed="false"
                  className="cursor-not-allowed rounded-full bg-transparent px-2.5 py-0.5 font-bangla text-xs opacity-60"
                  disabled
                  title="Bangla version coming soon"
                  type="button"
                >
                  বাংলা
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ---------- Main bar ---------- */}
      <div
        className={cn(
          'border-b',
          overlay
            ? 'border-white/20 bg-transparent'
            : 'border-ge-line bg-white', // Pushpo: solid white bar (Bay Icon style)
        )}
      >
        <div className="ge-wrap flex h-20 items-center justify-between gap-6">
          <Link aria-label="Pushpo Homes — home" className="no-underline" href="/">
            <PushpoLogo height={62} variant={overlay ? 'light' : 'color'} />
          </Link>

          <HeaderNav
            data={data}
            onToggleProjects={() => setProjectsOpenOn(projectsOpen ? null : pathname)}
            pathname={pathname}
            projectsOpen={projectsOpen}
          />

          <div className="flex items-center gap-3">
            {cta?.label && cta?.url && (
              <Link
                className={cn(
                  'ge-btn hidden h-[46px] items-center gap-2.5 whitespace-nowrap rounded-full px-5 text-[14.5px] font-semibold no-underline min-[861px]:inline-flex',
                  overlay ? 'bg-white text-ge-ink' : 'bg-ge-navy-2 text-white',
                )}
                href={cta.url}
              >
                {cta.label}
                <ArrowIcon className="ge-arr" />
              </Link>
            )}
            <button
              aria-label="Open menu"
              className={cn(
                'flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border bg-transparent min-[1101px]:hidden',
                overlay ? 'border-white/20' : 'border-ge-line',
              )}
              onClick={() => setMenuOpenOn(pathname)}
              type="button"
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </div>

      {projectsOpen && <ProjectsMenu menu={data?.projectsMenu} projects={projects} />}

      {menuOpen && (
        <MobileMenu
          cta={cta}
          navItems={data?.navItems}
          onClose={closeMenu}
          phoneHref={telHref(contact?.phone)}
          projectsHref={linkHref(data?.navItems?.find((item) => item.opensProjectsMenu)?.link)}
          whatsappHref={whatsappHref}
        />
      )}
    </header>
  )
}
