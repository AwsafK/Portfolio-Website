import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useTheme } from './ThemeContext';
import { ThemeToggle } from './ThemeToggle';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [active, setActive] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isDark } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map(l => l.href.replace('#', ''));
    const observers: IntersectionObserver[] = [];
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { threshold: 0.35 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach(o => o.disconnect());
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    document.getElementById(href.replace('#', ''))?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: scrolled ? 'var(--pg-nav-bg)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--pg-nav-border)' : 'none',
        transition: 'background 0.3s, border-color 0.3s, backdrop-filter 0.3s',
      }}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          onClick={e => { e.preventDefault(); handleNav('#home'); }}
          className="text-lg font-bold tracking-tight"
          style={{ fontFamily: 'Inter, sans-serif', textDecoration: 'none' }}
        >
          <span style={{ color: '#B451FB' }}>AK</span>
          <span style={{ color: 'var(--pg-text-muted)', fontWeight: 300 }}> / Portfolio</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(link => {
            const id = link.href.replace('#', '');
            const isActive = active === id;
            return (
              <button
                key={link.label}
                onClick={() => handleNav(link.href)}
                className="relative px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B451FB]"
                style={{
                  color: isActive ? '#B451FB' : 'var(--pg-text-secondary)',
                  background: isActive ? 'var(--pg-badge-bg)' : 'transparent',
                  fontFamily: 'Inter, sans-serif',
                }}
                onMouseEnter={e => {
                  if (!isActive) {
                    (e.currentTarget as HTMLButtonElement).style.color = 'var(--pg-text)';
                    (e.currentTarget as HTMLButtonElement).style.background = 'var(--pg-badge-bg)';
                  }
                }}
                onMouseLeave={e => {
                  if (!isActive) {
                    (e.currentTarget as HTMLButtonElement).style.color = 'var(--pg-text-secondary)';
                    (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
                  }
                }}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-4 rounded-full"
                    style={{ background: '#B451FB' }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Right side: toggle + mobile hamburger */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            className="md:hidden p-2 rounded-md transition-colors duration-200 focus:outline-none"
            style={{ color: 'var(--pg-text-muted)' }}
            onClick={() => setMenuOpen(v => !v)}
            onMouseEnter={e => ((e.currentTarget as HTMLButtonElement).style.color = 'var(--pg-text)')}
            onMouseLeave={e => ((e.currentTarget as HTMLButtonElement).style.color = 'var(--pg-text-muted)')}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="md:hidden px-6 pb-4"
          style={{
            background: isDark ? 'rgba(11,11,18,0.97)' : 'rgba(255,255,255,0.97)',
            backdropFilter: 'blur(16px)',
            borderBottom: '1px solid var(--pg-nav-border)',
          }}
        >
          {NAV_LINKS.map(link => {
            const id = link.href.replace('#', '');
            const isActive = active === id;
            return (
              <button
                key={link.label}
                onClick={() => handleNav(link.href)}
                className="block w-full text-left px-4 py-3 text-sm font-medium rounded-md mb-1 transition-colors duration-200"
                style={{
                  color: isActive ? '#B451FB' : 'var(--pg-text-secondary)',
                  background: isActive ? 'var(--pg-badge-bg)' : 'transparent',
                  fontFamily: 'Inter, sans-serif',
                }}
              >
                {link.label}
              </button>
            );
          })}
          <div className="pt-2 pb-1 px-4">
            <ThemeToggle />
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
