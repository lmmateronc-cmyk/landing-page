'use client'
import { useState, useEffect } from 'react'
import { personalInfo } from '@/data'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { label: 'Inicio',      href: '#hero' },
  { label: 'Sobre mí',    href: '#about' },
  { label: 'Servicios',   href: '#services' },
  { label: 'Portafolio',  href: '#portfolio' },
  { label: 'Testimonios', href: '#testimonials' },
  { label: 'Contacto',    href: '#cta' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-deep/80 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#hero" className="font-serif text-2xl font-bold tracking-tighter group flex items-center gap-2">
          <span className="text-periwinkle group-hover:text-frost transition-colors">LINA</span>
          <span className="text-frost group-hover:text-periwinkle transition-colors">MARCELA</span>
          <span className="text-periwinkle/50">.</span>
        </a>
        <ul className="hidden lg:flex gap-10">
          {links.map(l => (
            <li key={l.href}>
              <a href={l.href} className="text-frost/50 hover:text-periwinkle transition-all text-xs font-bold uppercase tracking-widest">{l.label}</a>
            </li>
          ))}
        </ul>
        <a href="#cta" className="hidden md:block px-6 py-2.5 bg-periwinkle/10 border border-periwinkle/30 text-periwinkle font-bold text-xs uppercase tracking-widest rounded-full hover:bg-periwinkle hover:text-deep transition-all duration-300">
          Contacto
        </a>
        <button className="md:hidden text-frost" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-deep border-t border-slate/20 px-6 py-4 flex flex-col gap-4"
          >
            {links.map(l => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-frost/70 hover:text-periwinkle transition-colors">{l.label}</a>
            ))}
            <a href="#cta" className="btn-primary text-center text-sm mt-2">Trabajemos juntas</a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
