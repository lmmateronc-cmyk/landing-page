'use client'
import { motion } from 'framer-motion'
import { personalInfo } from '@/data'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { fadeUp, staggerContainer } from '@/animations/variants'
import { Mail, Linkedin, Instagram, Twitter } from 'lucide-react'

export default function CTA() {
  const [ref, controls] = useScrollReveal()
  return (
    <section id="cta" className="py-32 relative overflow-hidden bg-deep">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div 
          ref={ref} animate={controls} initial="hidden" variants={staggerContainer}
          className="glass-card p-12 md:p-20 border-white/5 text-center relative overflow-hidden"
        >
          {/* Decorative background for the card */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-periwinkle/10 rounded-full blur-[80px] -z-10" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue/10 rounded-full blur-[80px] -z-10" />

          <motion.p variants={fadeUp} className="section-subtitle">¿Lista para empezar?</motion.p>
          <motion.h2 variants={fadeUp} className="section-title mb-8">
            Construyamos tu<br/><span className="text-gradient">historia juntas</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-frost/60 text-lg leading-relaxed mb-12 max-w-2xl mx-auto text-pretty">
            Si buscas construir una marca personal auténtica y poderosa, o necesitas comunicar con mayor impacto quién eres y lo que haces, estoy aquí para acompañarte en cada paso.
          </motion.p>
          
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <a href={`mailto:${personalInfo.email}`} className="btn-primary flex items-center justify-center gap-3">
              <Mail size={20} /> Enviar un mensaje
            </a>
            <a href={personalInfo.social.linkedin} target="_blank" rel="noopener noreferrer" className="btn-outline flex items-center justify-center gap-3">
              <Linkedin size={20} /> Conectar en LinkedIn
            </a>
          </motion.div>

          <motion.div variants={fadeUp} className="flex justify-center gap-8">
            {[
              { href: personalInfo.social.linkedin,  Icon: Linkedin, label: 'LinkedIn' },
              { href: personalInfo.social.instagram, Icon: Instagram, label: 'Instagram' },
              { href: personalInfo.social.twitter,   Icon: Twitter, label: 'Twitter' },
            ].map(({ href, Icon, label }) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer"
                className="group flex flex-col items-center gap-2 transition-all">
                <div className="w-14 h-14 rounded-2xl glass-card flex items-center justify-center text-frost/40 group-hover:text-periwinkle group-hover:border-periwinkle/30 transition-all duration-500">
                  <Icon size={24} />
                </div>
                <span className="text-[10px] uppercase tracking-widest text-frost/20 group-hover:text-periwinkle/50 transition-colors font-bold">{label}</span>
              </a>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
