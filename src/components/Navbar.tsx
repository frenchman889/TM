import { useState } from 'react';
import { Shield, Menu, X, ArrowRight } from 'lucide-react';
import type { NavItem } from '../types';

interface NavbarProps {
  onActionClick: (action: string) => void;
}

const navItems: NavItem[] = [
  { label: 'Players', href: '#players' },
  { label: 'Scouts', href: '#scouts' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onActionClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header id="main-header" className="sticky top-0 z-50 w-full border-b border-neutral-800 bg-neutral-950/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo & Name */}
        <a
          id="brand-logo"
          href="#"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-lg p-1"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-neutral-950 shadow-md shadow-emerald-950/40 transition-transform duration-200 group-hover:scale-105">
            <Shield className="h-6 w-6 stroke-[2.2] text-neutral-950" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-tight text-white group-hover:text-emerald-400 transition-colors">
              TM FOOTBALL
            </span>
            <span className="text-[11px] font-semibold tracking-wider text-emerald-400/90 uppercase">
              Academy
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav id="desktop-nav" aria-label="Main Navigation" className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              id={`nav-link-${item.label.toLowerCase()}`}
              href={item.href}
              className="text-sm font-medium text-neutral-300 transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop Action Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button
            id="nav-login-btn"
            type="button"
            onClick={() => onActionClick('Login')}
            className="rounded-lg px-4 py-2 text-sm font-semibold text-neutral-300 transition-colors hover:bg-neutral-800 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            Login
          </button>
          <button
            id="nav-join-btn"
            type="button"
            onClick={() => onActionClick('Join')}
            className="group flex items-center gap-1.5 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-neutral-950 transition-all hover:bg-emerald-400 hover:shadow-lg hover:shadow-emerald-500/20 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            <span>Join</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Mobile Menu Toggle Button */}
        <div className="flex md:hidden">
          <button
            id="mobile-menu-toggle"
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="inline-flex items-center justify-center rounded-lg p-2 text-neutral-400 hover:bg-neutral-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div id="mobile-nav" className="border-b border-neutral-800 bg-neutral-950 px-4 pt-2 pb-6 md:hidden">
          <div className="flex flex-col space-y-3">
            {navItems.map((item) => (
              <a
                key={item.label}
                id={`mobile-nav-${item.label.toLowerCase()}`}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-base font-medium text-neutral-300 hover:bg-neutral-900 hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-4 flex flex-col gap-2 pt-3 border-t border-neutral-800">
              <button
                id="mobile-login-btn"
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onActionClick('Login');
                }}
                className="w-full rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-2.5 text-center text-sm font-semibold text-neutral-200 hover:bg-neutral-800"
              >
                Login
              </button>
              <button
                id="mobile-join-btn"
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onActionClick('Join');
                }}
                className="w-full rounded-lg bg-emerald-500 px-4 py-2.5 text-center text-sm font-semibold text-neutral-950 hover:bg-emerald-400"
              >
                Join TM Football Academy
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
