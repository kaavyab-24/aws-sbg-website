import Link from 'next/link'
import { Fragment } from 'react'
import { club, copyright, emailLink, siteDescription } from '@/content/club'
import { footerNavigation, footerResources, footerContactHeading } from '@/content/navigation'



export default function Footer() {
  return (
    <footer className="bg-secondary border-t-default">
      <div className="max-w-7xl mx-auto px-6 py-10 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-x-6 gap-y-8 md:gap-12">

          {/* Brand */}
          <div className="col-span-2 md:col-span-4">
            <Link href="/" className="flex items-center gap-2.5 mb-4 w-fit">
              <div className="w-8 h-8 rounded-full overflow-hidden bg-white/10 shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={club.logo}
                    alt={`${club.name} logo`}
                    width={32}
                    height={32}
                    className="w-full h-full object-cover"
                  />
                </div>
              <span className="font-semibold text-sm tracking-tight text-primary">
                {club.name}
              </span>
            </Link>
            <p className="text-sm leading-relaxed max-w-[30ch] text-muted">
              {siteDescription}
            </p>
            <p className="mt-6 text-xs leading-relaxed text-muted">
              {club.affiliation.map((line, i) => (
                <Fragment key={line}>
                  {i > 0 && <br />}
                  {line}
                </Fragment>
              ))}
            </p>
          </div>

          <div className="hidden md:block md:col-span-2" />

          {/* Navigation */}
          <div className="md:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-widest mb-4 text-muted">
              {footerNavigation.heading}
            </p>
            <ul className="flex flex-col gap-3">
              {footerNavigation.links.map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="footer-link text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href={club.links.join} target="_blank" rel="noopener noreferrer" className="footer-link text-sm">
                  {footerNavigation.joinLabel}
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="md:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-widest mb-4 text-muted">
              {footerResources.heading}
            </p>
            <ul className="flex flex-col gap-3">
              {footerResources.links.map(link => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className="footer-link text-sm">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 md:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-widest mb-4 text-muted">
              {footerContactHeading}
            </p>
            <ul className="flex flex-col gap-3">
              <li>
                <a href={emailLink} className="footer-link text-sm">
                  {club.email}
                </a>
              </li>
              <li className="text-sm text-muted">
                {club.address.map((line, i) => (
                  <Fragment key={line}>
                    {i > 0 && <br />}
                    {line}
                  </Fragment>
                ))}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 md:mt-16 pt-6 md:pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-top-faint">
          <p className="text-xs text-muted">
            &copy; {copyright}
          </p>
          <p className="text-xs text-muted">
            {club.disclaimer}
          </p>
        </div>
      </div>
    </footer>
  )
}
