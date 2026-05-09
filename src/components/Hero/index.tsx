'use client'
import { motion } from 'framer-motion'
import { personalInfo, stats } from '@/data'
import { fadeUp, staggerContainer } from '@/animations/variants'
import { ArrowDown } from 'lucide-react'

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center bg-deep bg-mesh overflow-hidden pt-32">
      {/* SVG Clip Path Definition */}
      <svg width="0" height="0" className="absolute">
        <defs>
          <clipPath id="organic-blob" clipPathUnits="objectBoundingBox">
            <path d="M0.91,0.341 c0.048,0.065,0.09,0.134,0.09,0.203 c0,0.198,-0.201,0.358,-0.449,0.358 S0.102,0.742,0.102,0.544 c0,-0.069,0.042,-0.138,0.09,-0.203 c0.048,-0.065,0.108,-0.12,0.177,-0.161 c0.088,-0.052,0.163,-0.052,0.251,0 c0.069,0.041,0.142,0.096,0.24,0.161" />
          </clipPath>
        </defs>
      </svg>

      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -right-20 w-[600px] h-[600px] bg-periwinkle/20 rounded-full blur-[150px]" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-blue/20 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="text-left lg:pr-12"
        >
          <motion.p variants={fadeUp} className="section-subtitle">
            Comunicación con propósito
          </motion.p>
          <motion.h1 variants={fadeUp} className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-frost leading-[0.9] mb-8">
            LINA <br />
            <span className="text-gradient">MARCELA</span> <br />
            <span className="text-periwinkle">MATERÓN</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="text-blue text-xl font-medium mb-4 tracking-wide border-l-2 border-periwinkle/30 pl-6">
            {personalInfo.title}
          </motion.p>
          <motion.p variants={fadeUp} className="text-frost/60 text-lg max-w-lg mb-12 leading-relaxed">
            {personalInfo.tagline}
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-wrap gap-6">
            <a href="#services" className="btn-primary">Ver servicios</a>
            <a href="#about" className="btn-outline">Conocer más</a>
          </motion.div>

          {/* Stats */}
          <motion.div variants={fadeUp} className="mt-16 flex gap-12">
            <div>
              <p className="font-serif text-5xl font-bold text-periwinkle">7+</p>
              <p className="text-frost/30 text-xs uppercase tracking-widest mt-2">Años de Exp.</p>
            </div>
            <div>
              <p className="font-serif text-5xl font-bold text-periwinkle">60+</p>
              <p className="text-frost/30 text-xs uppercase tracking-widest mt-2">Marcas</p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative group"
        >
          {/* Organic Shape for Image */}
          <div className="relative z-10 w-full max-w-[500px] aspect-[4/5] mx-auto overflow-hidden bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[3rem] shadow-2xl">
            <div className="absolute inset-0 bg-white" /> {/* Base color for the image if it has transparency */}
            <img 
              src="/lina.png" 
              alt={personalInfo.name}
              className="w-full h-full object-cover object-top scale-105 group-hover:scale-110 transition-transform duration-1000"
            />
            {/* Subtle Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-deep/60 via-transparent to-transparent opacity-80" />
          </div>

          {/* Floating decorative elements */}
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 -left-10 w-32 h-32 bg-periwinkle/30 rounded-full blur-3xl z-0" 
          />
          <motion.div 
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue/20 rounded-full blur-3xl z-0" 
          />

          {/* Experience Badge */}
          <motion.div 
            initial={{ opacity: 0, rotate: -20 }}
            animate={{ opacity: 1, rotate: 0 }}
            transition={{ delay: 0.8 }}
            className="absolute top-20 -right-8 glass-card p-6 z-20 shadow-2xl backdrop-blur-2xl border-white/20"
          >
            <p className="text-frost text-sm font-bold uppercase tracking-tighter text-center">Consultora<br/>Estratégica</p>
          </motion.div>
        </motion.div>
      </div>

      <a href="#about" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-frost/30 hover:text-periwinkle transition-colors animate-bounce">
        <ArrowDown size={24} />
      </a>
    </section>
  )
}
