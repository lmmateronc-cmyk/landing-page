'use client'
import { motion } from 'framer-motion'
import { services } from '@/data'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { fadeUp, staggerContainer } from '@/animations/variants'
import { Sparkles, MessageCircle, PenTool, BarChart2 } from 'lucide-react'

const iconMap: Record<string, React.ElementType> = { Sparkles, MessageCircle, PenTool, BarChart2 }

export default function Services() {
  const [ref, controls] = useScrollReveal()
  return (
    <section id="services" className="py-32 bg-deep relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-periwinkle/5 rounded-full blur-[100px]" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div ref={ref} animate={controls} initial="hidden" variants={staggerContainer}>
          <div className="text-center mb-20">
            <motion.p variants={fadeUp} className="section-subtitle">Lo que hago</motion.p>
            <motion.h2 variants={fadeUp} className="section-title">
              Servicios <span className="text-gradient">especializados</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-frost/40 max-w-2xl mx-auto mt-4">
              Acompañamiento integral para potenciar tu identidad y comunicación en el entorno digital.
            </motion.p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((s) => {
              const Icon = iconMap[s.icon]
              return (
                <motion.div
                  key={s.title} variants={fadeUp}
                  whileHover={{ y: -10 }}
                  className="glass-card p-8 border-white/5 hover:border-periwinkle/30 transition-all duration-500 flex flex-col h-full group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-periwinkle/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500 group-hover:bg-periwinkle/20">
                    {Icon && <Icon size={28} className="text-periwinkle" />}
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-frost mb-4 leading-tight">{s.title}</h3>
                  <p className="text-frost/60 text-base leading-relaxed mb-8 flex-grow">{s.description}</p>
                  
                  <div className="mt-auto">
                    <div className="w-8 h-1 bg-periwinkle/30 rounded-full group-hover:w-full transition-all duration-700" />
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
