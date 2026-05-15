'use client' 

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/',             label: 'Home' },
  { href: '/about',        label: 'About' },
  { href: '/solutions',    label: 'Solutions' },
  { href: '/innovation',   label: 'Innovation' },
  { href: '/products',     label: 'Products' },
  { href: '/careers',      label: 'Careers' },
  { href: '/blog',         label: 'Blog' },
  { href: '/partnerships', label: 'Partners' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-[6%] h-[72px] transition-all duration-300 ${
          scrolled ? 'bg-n-bg/95 backdrop-blur-xl border-b border-n' : 'bg-transparent'
        }`}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 relative flex-shrink-0">
            {/* SVG representation of the N logo */}
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              <circle cx="50" cy="50" r="48" stroke="rgba(0,212,255,0.3)" strokeWidth="1"/>
              <text x="50" y="68" textAnchor="middle" fontFamily="Orbitron" fontWeight="900" fontSize="62" fill="#00d4ff">N</text>
            </svg>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-orbitron text-lg font-black tracking-widest text-n-cyan text-glow-cyan">
              NELITE
            </span>
            <span className="font-mono text-[0.5rem] tracking-[0.28em] text-n-muted uppercase">
              Global
            </span>
          </div>
        </Link>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`px-3 py-2 font-rajdhani font-semibold text-[0.8rem] tracking-widest uppercase transition-colors ${
                  pathname === l.href ? 'text-n-cyan' : 'text-n-muted hover:text-n-cyan'
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <Link
          href="/contact"
          className="hidden lg:inline-flex items-center px-5 py-2 border border-n-cyan text-n-cyan font-rajdhani font-semibold text-[0.8rem] tracking-widest uppercase rounded-sm transition-all hover:bg-n-cyan hover:text-n-bg"
        >
          Get In Touch
        </Link>

        {/* Hamburger */}
        <button
          className="lg:hidden flex flex-col gap-[5px] p-1"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-n-cyan transition-all ${open ? 'rotate-45 translate-y-[7px]' : ''}`} />
          <span className={`block w-6 h-0.5 bg-n-cyan transition-all ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-n-cyan transition-all ${open ? '-rotate-45 -translate-y-[7px]' : ''}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`fixed top-[72px] left-0 right-0 z-40 bg-n-bg/98 border-b border-n transition-all duration-300 lg:hidden ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="px-[6%] py-4 flex flex-col">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="py-3 font-rajdhani font-semibold text-sm tracking-widest uppercase text-n-muted hover:text-n-cyan border-b border-n2 last:border-0 transition-colors"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="mt-4 text-center py-3 border border-n-cyan text-n-cyan font-semibold text-sm tracking-widest uppercase rounded-sm"
          >
            Get In Touch
          </Link>
        </div>
      </div>
    </>
  );
}