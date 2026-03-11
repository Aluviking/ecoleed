import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  HiArrowRight,
  HiShieldCheck,
  HiLightningBolt,
  HiStar,
  HiCheckCircle,
} from 'react-icons/hi'

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }
const item    = {
  hidden:  { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY    = useTransform(scrollYProgress, [0, 1], ['0%', '15%'])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section
      id="inicio"
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden bg-cream-50"
    >
      {/* Dot grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(0,160,80,0.08) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />
      {/* Fade edges */}
      <div className="absolute inset-0 bg-gradient-to-b from-cream-50 via-transparent to-cream-50 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-cream-50 via-transparent to-transparent pointer-events-none lg:hidden" />

      <motion.div
        style={{ opacity }}
        className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-28 pb-16 grid lg:grid-cols-[1fr_1.1fr] gap-12 xl:gap-20 items-center"
      >
        {/* ── LEFT ── */}
        <motion.div variants={stagger} initial="hidden" animate="visible">
          {/* Badge */}
          <motion.div variants={item}
            className="inline-flex items-center gap-2 bg-white border border-eco-200 shadow-sm px-4 py-2 rounded-full mb-8"
          >
            <HiShieldCheck className="w-4 h-4 text-eco-500" />
            <span className="text-eco-700 text-xs font-semibold">Empresa chilena certificada · Desde 2011</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={item}
            className="text-5xl md:text-6xl xl:text-[72px] font-black leading-[0.92] tracking-tight mb-6"
          >
            <span className="text-cream-900">Energía que</span>
            <br />
            <span className="text-gradient">calienta</span>
            <br />
            <span className="text-cream-900">sin contaminar.</span>
          </motion.h1>

          <motion.p variants={item} className="text-cream-500 text-lg leading-relaxed mb-8 max-w-md">
            Paneles calefactores, kits fotovoltaicos y piso radiante eléctrico.
            Soluciones para hogares y empresas que reducen hasta un{' '}
            <span className="font-semibold text-cream-800">70% el gasto energético.</span>
          </motion.p>

          {/* Trust signals */}
          <motion.div variants={item} className="flex flex-wrap gap-x-6 gap-y-3 mb-10">
            {[
              { icon: HiCheckCircle, text: 'Instalación certificada' },
              { icon: HiCheckCircle, text: '2 años de garantía' },
              { icon: HiCheckCircle, text: 'Sin obra mayor' },
            ].map((t, i) => {
              const Icon = t.icon
              return (
                <div key={i} className="flex items-center gap-2">
                  <Icon className="w-4 h-4 text-eco-500 shrink-0" />
                  <span className="text-cream-700 text-sm font-medium">{t.text}</span>
                </div>
              )
            })}
          </motion.div>

          {/* CTAs */}
          <motion.div variants={item} className="flex flex-col sm:flex-row gap-3">
            <a href="#productos" className="btn-primary text-base">
              <span>Explorar productos</span>
              <HiArrowRight className="w-4 h-4" />
            </a>
            <a href="#contacto" className="btn-ghost text-base">
              <span>Cotizar gratis</span>
            </a>
          </motion.div>

          {/* Rating */}
          <motion.div variants={item} className="flex items-center gap-3 mt-8">
            <div className="flex -space-x-2">
              {['#d4edda','#c3e6cb','#b1dfbb','#a0d9ab'].map((c, i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white" style={{ background: c }} />
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1">
                {Array(5).fill(0).map((_, i) => (
                  <HiStar key={i} className="w-3.5 h-3.5 text-amber-400" />
                ))}
                <span className="text-cream-900 font-bold text-sm ml-1">4.9</span>
              </div>
              <span className="text-cream-400 text-xs">+500 clientes satisfechos</span>
            </div>
          </motion.div>
        </motion.div>

        {/* ── RIGHT: image stack ── */}
        <motion.div style={{ y: imgY }} className="relative hidden lg:block h-[580px]">
          {/* Main image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=85"
              alt="Instalación de paneles solares fotovoltaicos"
              className="w-full h-full object-cover"
            />
            {/* Dark gradient at bottom for legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-cream-900/50 via-transparent to-transparent" />

            {/* Bottom label inside image */}
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
              <div>
                <p className="text-white/70 text-xs font-medium mb-0.5">Sistema instalado</p>
                <p className="text-white font-bold text-sm">Kit Fotovoltaico On-Grid</p>
              </div>
              <div className="bg-eco-500 text-white text-xs font-bold px-3 py-1.5 rounded-xl">
                Hasta 80% ahorro
              </div>
            </div>
          </motion.div>

          {/* Floating card — heater product */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -left-10 top-1/3 w-56 rounded-2xl overflow-hidden shadow-xl border-4 border-white"
          >
            <img
              src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=400&q=80"
              alt="Interior calefaccionado"
              className="w-full h-32 object-cover"
            />
            <div className="bg-white px-3 py-2.5">
              <p className="text-cream-400 text-[10px] font-medium uppercase tracking-wider">Panel Mural</p>
              <p className="text-cream-900 font-bold text-xs">Cristal de Carbono 720W</p>
              <p className="text-eco-600 font-semibold text-xs mt-0.5">$86/hora operación</p>
            </div>
          </motion.div>

          {/* Metric chip — 70% */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.85 }}
            className="absolute -top-4 right-8 bg-white rounded-2xl shadow-xl px-5 py-4 border border-cream-100"
          >
            <div className="text-3xl font-black text-cream-900 leading-none">70%</div>
            <div className="text-eco-600 text-xs font-semibold mt-1">Ahorro energético</div>
            <div className="text-cream-400 text-[10px]">vs calefacción a gas</div>
          </motion.div>

          {/* CO2 chip */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 1.05 }}
            className="absolute bottom-16 -right-6 bg-cream-900 text-white rounded-2xl px-4 py-3 shadow-xl"
          >
            <div className="flex items-center gap-2">
              <HiShieldCheck className="w-5 h-5 text-eco-400" />
              <div>
                <div className="font-bold text-sm">Cero emisiones</div>
                <div className="text-white/50 text-xs">en operación</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-cream-50 to-transparent pointer-events-none" />
    </section>
  )
}
