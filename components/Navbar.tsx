'use client'

import { useState, useEffect, Fragment } from 'react'
import Link from 'next/link'
import { club } from '@/content/club'
import { navbarLinks as navLinks, navbarJoinLabel } from '@/content/navigation'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { List, X } from '@phosphor-icons/react'

// Menu links and the club name/logo live in content/navigation.ts and content/club.ts.

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handler = () => {
      const isScrolled = window.scrollY > 80
      setScrolled(isScrolled)

      if (!isScrolled) {
        setExpanded(false)
        setMobileOpen(false)
      }
    }

    window.addEventListener('scroll', handler, { passive: true })
    handler()

    return () => window.removeEventListener('scroll', handler)
  }, [])

  // Close the phone menu whenever the page changes.
  const [lastPath, setLastPath] = useState(pathname)
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setMobileOpen(false)
  }

  const isCompact = scrolled && !expanded

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 flex justify-center">
      <motion.div
        initial={false}
        animate={{
          width: isCompact
            ? 200
            : 'min(1100px, calc(100vw - 32px))',
          height: isCompact ? 40 : 68,
        }}
        transition={{
          type: 'spring',
          stiffness: 260,
          damping: 28,
          mass: 0.8,
        }}
        onMouseEnter={() => {
          if (scrolled && window.matchMedia('(hover: hover)').matches) {
            setExpanded(true)
          }
        }}
        onMouseLeave={() => setExpanded(false)}
        className={`
          relative overflow-hidden rounded-full
          border backdrop-blur-[28px] backdrop-saturate-150
          ring-1 ring-black/10
          transition-colors duration-300
          ${
            isCompact
              ? 'bg-[color:color-mix(in_srgb,var(--color-glass)_25%,transparent)] border-white/[0.08] shadow-[0_3px_18px_rgba(0,0,0,0.12)]'
              : scrolled
                ? 'bg-[color:color-mix(in_srgb,var(--color-glass-deep)_60%,transparent)] border-white/[0.16] shadow-[0_10px_40px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.12)]'
                : 'bg-[color:color-mix(in_srgb,var(--color-glass)_40%,transparent)] border-white/[0.16] shadow-[0_8px_35px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.12)]'
          }
        `}
      >
        {/* Full Navbar */}
        <AnimatePresence mode="wait">
          {!isCompact && (
            <motion.div
              key="expanded"
              initial={scrolled ? { opacity: 0, scale: 0.96 } : false}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.18 }}
              className="absolute inset-0 grid grid-cols-[minmax(0,1fr)_auto] md:grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-6"
            >
              {/* Logo */}
              <Link
                href="/"
                className="flex items-center gap-2.5 group min-w-0"
              >
                <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 bg-white/10 ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-105">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={club.logo}
                    alt={`${club.name} logo`}
                    width={40}
                    height={40}
                    className="w-full h-full object-cover"
                  />
                </div>

                <span className="font-semibold text-sm sm:text-[15px] tracking-tight text-primary whitespace-nowrap">
                  {club.name}
                  <span className="font-normal ml-1.5 hidden sm:inline text-xs text-muted">
                    {club.universityShort}
                  </span>
                </span>
              </Link>

                            {/* Desktop Navigation */}
              <nav className="hidden md:flex items-center gap-1 p-1 rounded-full bg-white/[0.025] border border-white/[0.08]">
                {navLinks.map((link, i) => {
                  const active = pathname === link.href

                  return (
                    <Fragment key={link.href}>
                      {i > 0 && <span aria-hidden className="h-4 w-px bg-white/[0.14]" />}
                      <Link
                        href={link.href}
                        className={`
                          px-5 py-2.5 rounded-full text-sm font-medium
                          transition-all duration-300
                          ${
                            active
                              ? 'bg-white/[0.12] text-primary shadow-sm'
                              : 'text-secondary hover:text-primary hover:bg-white/[0.07]'
                          }
                        `}
                      >
                        {link.label}
                      </Link>
                    </Fragment>
                  )
                })}
              </nav>

              {/* Desktop CTA */}
              <div className="hidden md:flex justify-self-end">
                <Link
                  href={club.links.join}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    px-5 py-2.5 rounded-full text-sm font-semibold
                    text-[color:var(--color-on-accent)]
                    bg-gradient-to-r from-[color:var(--color-accent-primary)] to-[color:var(--color-accent-secondary)]
                    border border-white/15
                    shadow-[0_4px_18px_color-mix(in_srgb,var(--color-accent-secondary)_25%,transparent)]
                    hover:shadow-[0_5px_25px_color-mix(in_srgb,var(--color-accent-secondary)_45%,transparent)]
                    hover:brightness-110
                    active:scale-[0.97]
                    transition-all duration-300
                  "
                >
                  {navbarJoinLabel}
                </Link>
              </div>

              {/* Mobile Toggle */}
              <button
                className="md:hidden justify-self-end w-10 h-10 flex items-center justify-center rounded-full text-primary bg-white/[0.07] border border-white/[0.08]"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation"
              >
                {mobileOpen ? <X size={21} /> : <List size={21} />}
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Compact Pill */}
        <AnimatePresence>
          {isCompact && (
            <motion.button
              key="compact"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85}}
              transition={{ duration: 0.18 }}
              onClick={() => setExpanded(true)}
              className="absolute inset-0 w-full flex items-center justify-center gap-2 text-primary"
              aria-label="Expand navigation"
            >
              <div className="w-7 h-7 rounded-full overflow-hidden bg-white/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={club.logo}
                  alt=""
                  width={28}
                  height={28}
                  className="w-full h-full object-cover"
                />
              </div>

              <span className="text-xs font-medium tracking-tight whitespace-nowrap">
                {club.name}
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="
              md:hidden absolute top-[76px] inset-x-4
              p-3 rounded-[26px]
              bg-[color:color-mix(in_srgb,var(--color-glass)_90%,transparent)] backdrop-blur-2xl
              border border-white/[0.12]
              shadow-[0_15px_45px_rgba(0,0,0,0.4)]
              flex flex-col gap-1
            "
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`
                  px-5 py-3.5 rounded-2xl text-sm font-medium
                  transition-all
                  ${
                    pathname === link.href
                      ? 'bg-white/[0.12] text-primary'
                      : 'text-secondary hover:bg-white/[0.07] hover:text-primary'
                  }
                `}
              >
                {link.label}
              </Link>
            ))}

            <Link
              href={club.links.join}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="
                mt-2 px-5 py-3.5 rounded-2xl
                text-sm font-semibold text-[color:var(--color-on-accent)] text-center
                bg-gradient-to-r from-[color:var(--color-accent-primary)] to-[color:var(--color-accent-secondary)]
              "
            >
              {navbarJoinLabel}
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
