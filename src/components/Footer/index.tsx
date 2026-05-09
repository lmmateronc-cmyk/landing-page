import { personalInfo } from '@/data'

const links = [
  { label: 'Sobre mí',   href: '#about' },
  { label: 'Servicios',  href: '#services' },
  { label: 'Portafolio', href: '#portfolio' },
  { label: 'Contacto',   href: '#cta' },
]

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-deep border-t border-slate/10 py-12">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <a href="#hero" className="font-serif text-2xl font-bold text-periwinkle tracking-tighter">
          LINA MARCELA<span className="text-frost">.</span>
        </a>
        <nav className="flex flex-wrap justify-center gap-6">
          {links.map(l => (
            <a key={l.href} href={l.href} className="text-frost/50 hover:text-periwinkle text-sm transition-colors">{l.label}</a>
          ))}
        </nav>
        <p className="text-frost/30 text-sm">© {year} {personalInfo.shortName}</p>
      </div>
    </footer>
  )
}
