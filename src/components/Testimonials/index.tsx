'use client'

import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'

const testimonials = [
  {
    name: "Elena Rodríguez",
    role: "CEO en TechFlow",
    content: "Trabajar con Lina ha sido una experiencia transformadora para nuestra marca. Su visión creativa y atención al detalle superaron todas nuestras expectativas.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena"
  },
  {
    name: "Marco Valenzuela",
    role: "Director de Marketing",
    content: "La capacidad de Lina para capturar la esencia de nuestro mensaje en un diseño tan limpio y efectivo es asombrosa. ¡Altamente recomendada!",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marco"
  },
  {
    name: "Sofía Méndez",
    role: "Emprendedora",
    content: "El profesionalismo y la puntualidad fueron claves. El resultado final no solo es hermoso, sino que también ha mejorado nuestras conversiones significativamente.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sofia"
  }
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-32 relative overflow-hidden bg-deep">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-subtitle"
          >
            Testimonios
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-title"
          >
            Historias de <span className="text-gradient">éxito</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass-card p-10 border-white/5 relative group hover:border-periwinkle/30 transition-all duration-500"
            >
              <div className="absolute top-10 right-10 text-periwinkle/10 group-hover:text-periwinkle/20 transition-colors duration-500">
                <Quote size={60} fill="currentColor" />
              </div>
              
              <div className="relative z-10 h-full flex flex-col">
                <p className="text-frost/70 text-lg italic mb-10 leading-relaxed text-pretty">
                  "{testimonial.content}"
                </p>
                
                <div className="mt-auto flex items-center gap-5">
                  <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-periwinkle/20 group-hover:border-periwinkle/50 transition-colors duration-500">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-frost text-lg">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-periwinkle font-medium">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Background decorative elements */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-periwinkle/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute top-1/4 right-0 w-64 h-64 bg-blue/5 rounded-full blur-[100px] -z-10" />
    </section>
  )
}
