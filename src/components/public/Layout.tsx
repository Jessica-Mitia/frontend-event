import React from 'react';
import { Link } from '@tanstack/react-router';
import { Calendar, User, Heart, Info, Menu, X } from 'lucide-react';
import { Button } from '@blinkdotnew/ui';
import { useState } from 'react';

export function PublicLayout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: 'Planning', icon: Calendar, to: '/event' },
    { label: 'Favoris', icon: Heart, to: '/favorites' },
    { label: 'Intervenants', icon: User, to: '/speakers' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 w-full border-b glass-panel px-4 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl tracking-tighter">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground">
            ES
          </div>
          <span>EventSync</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors flex items-center gap-2"
              activeProps={{ className: 'text-primary' }}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          ))}
          <Button size="sm" variant="outline">Connexion Admin</Button>
        </nav>

        {/* Mobile Nav Toggle */}
        <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-background/95 backdrop-blur-sm pt-20 px-4">
          <nav className="flex flex-col gap-4">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="text-xl font-bold p-4 border-b border-white/5 flex items-center gap-4"
                onClick={() => setIsMenuOpen(false)}
              >
                <item.icon className="w-6 h-6 text-primary" />
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}

      <main className="flex-1">
        {children}
      </main>

      <footer className="border-t py-8 px-4 text-center text-muted-foreground text-sm">
        <p>© 2026 EventSync. Propulsé par l'innovation.</p>
      </footer>
    </div>
  );
}
