'use client'
import { motion } from 'framer-motion'
import { portfolio } from '@/data'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { fadeUp, staggerContainer } from '@/animations/variants'
import { ArrowUpRight } from 'lucide-react'

const categoryColors: Record<string, string> = {
  'Marca Personal': 'bg-periwinkle/20 text-periwinkle',
  'Comunicación':   'bg-blue/20 text-blue',
  'Contenido':      'bg-slate/30 text-frost',
  'Digital':        'bg-navy/60 text-frost/80',
}

export default function Portfolio() {
  const [ref, controls] = useScrollReveal()
  return (
    <section id="portfolio" className="py-32 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue/5 rounded-full blur-[100px]" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div ref={ref} animate={controls} initial="hidden" variants={staggerContainer}>
          <div className="text-center mb-20">
            <motion.p variants={fadeUp} className="section-subtitle">Mi trabajo</motion.p>
            <motion.h2 variants={fadeUp} className="section-title">
              Proyectos <span className="text-gradient">destacados</span>
            </motion.h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {portfolio.map((p) => (
              <motion.div
                key={p.title} variants={fadeUp}
                whileHover={{ y: -10 }}
                className="glass-card p-10 border-white/5 hover:border-periwinkle/30 transition-all duration-500 relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 p-8">
                  <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-frost/30 group-hover:text-periwinkle group-hover:border-periwinkle/30 transition-all duration-500">
                    <ArrowUpRight size={20} />
                  </div>
                </div>

                <div className="flex items-start gap-4 mb-6">
                  <span className={`text-[10px] px-4 py-1.5 rounded-full font-bold uppercase tracking-widest ${categoryColors[p.category] || 'bg-slate/20 text-periwinkle'}`}>
                    {p.category}
                  </span>
                </div>

                <h3 className="font-serif text-3xl font-bold text-frost mb-6 group-hover:text-periwinkle transition-colors duration-500">{p.title}</h3>
                <p className="text-frost/60 text-lg leading-relaxed mb-10">{p.description}</p>
                
                <div className="inline-flex items-center gap-4 py-3 px-6 rounded-2xl bg-periwinkle/5 border border-periwinkle/10">
                  <div className="w-2 h-2 rounded-full bg-periwinkle animate-pulse" />
                  <span className="text-periwinkle font-bold text-sm tracking-tight">{p.result}</span>
                </div>

                {/* Background decorative element */}
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-periwinkle/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
