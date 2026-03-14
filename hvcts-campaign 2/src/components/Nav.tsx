'use client'

import Link from 'next/link'

export default function Nav() {
  const scrollTo = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <nav>
      <a href="#" className="nav-logo" onClick={scrollTo('#hero')}>
        Shout <span>Unfair Tax</span>
      </a>
      <ul className="nav-links">
        <li><a href="#what-is-it" onClick={scrollTo('#what-is-it')}>The Tax</a></li>
        <li><a href="#concerns" onClick={scrollTo('#concerns')}>Our Concerns</a></li>
        <li><a href="#timeline" onClick={scrollTo('#timeline')}>Timeline</a></li>
        <li><a href="#research" onClick={scrollTo('#research')} className="nav-btn-outline">Research</a></li>
        <li><a href="#links" onClick={scrollTo('#links')} className="nav-btn-outline">Links</a></li>
        <li><a href="#take-action" onClick={scrollTo('#take-action')} className="nav-cta">Take Action</a></li>
      </ul>
    </nav>
  )
}
