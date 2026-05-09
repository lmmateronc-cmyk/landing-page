'use client'
import { motion } from 'framer-motion'
import { personalInfo } from '@/data'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { fadeUp, staggerContainer, slideInLeft } from '@/animations/variants'
import { MapPin, Mail, Phone } from 'lucide-react'

export default function About() {
  const [ref, controls] = useScrollReveal()
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-periwinkle/5 rounded-full blur-[100px]" />
      
      <motion.div
        ref={ref} animate={controls} initial="hidden" variants={staggerContainer}
        className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center"
      >
        <motion.div variants={slideInLeft} className="relative group">
          {/* Organic Image Container */}
          <div className="relative z-10 aspect-square max-w-md mx-auto rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl bg-white">
            <img 
              src="/lina.png" 
              alt={personalInfo.name}
              className="w-full h-full object-cover object-top grayscale hover:grayscale-0 transition-all duration-1000 scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-periwinkle/20 to-transparent mix-blend-overlay" />
          </div>
          
          {/* Decorative stats card */}
          <motion.div 
            whileHover={{ y: -10 }}
            className="absolute -bottom-10 -right-4 glass-card p-8 shadow-2xl z-20 border-white/20"
          >
            <p className="font-serif text-5xl font-bold text-periwinkle leading-none">7+</p>
            <p className="text-frost/60 text-xs font-bold uppercase tracking-widest mt-2">Años de<br/>Trayectoria</p>
          </motion.div>

          {/* Decorative floating ring */}
          <div className="absolute -top-10 -left-10 w-full h-full border border-periwinkle/10 rounded-[3rem] -z-10 group-hover:rotate-6 transition-transform duration-1000" />
        </motion.div>
 
        <div className="relative">
          <motion.p variants={fadeUp} className="section-subtitle">Sobre mí</motion.p>
          <motion.h2 variants={fadeUp} className="section-title">
            Transformo tu visión en una <br/>
            <span className="text-gradient">marca con alma</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-frost/70 text-lg leading-relaxed mb-10 text-pretty">
            {personalInfo.bio}
          </motion.p>
          
          <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
            <div className="flex items-center gap-4 glass-card p-4 border-white/5">
              <div className="w-10 h-10 rounded-full bg-periwinkle/10 flex items-center justify-center text-periwinkle">
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-frost/40 font-bold">Ubicación</p>
                <p className="text-frost/80 text-sm">{personalInfo.location}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 glass-card p-4 border-white/5">
              <div className="w-10 h-10 rounded-full bg-periwinkle/10 flex items-center justify-center text-periwinkle">
                <Mail size={20} />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-frost/40 font-bold">Email</p>
                <p className="text-frost/80 text-sm">{personalInfo.email}</p>
              </div>
            </div>
          </motion.div>
          
          <motion.a variants={fadeUp} href="#cta" className="btn-primary inline-flex items-center gap-3">
            Iniciemos tu proyecto
            <span className="w-2 h-2 rounded-full bg-deep animate-ping" />
          </motion.a>
        </div>
      </motion.div>
    </section>
  )
}
